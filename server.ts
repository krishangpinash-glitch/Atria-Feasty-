import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini Client with correct user-agent header
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// API route: Gemini information generator for dishes with exponential backoff & model fallbacks
app.post("/api/gemini/dish-info", async (req, res) => {
  const { name, category, vegNonVeg, price } = req.body;

  if (!name || !category) {
    return res.status(400).json({ error: "Dish name and category are required." });
  }

  // Model aliases to try sequentially if a model suffers transient outage
  const modelOptions = ["gemini-3.1-flash-lite", "gemini-3.5-flash"];
  let lastError: any = null;

  for (const modelName of modelOptions) {
    let delayMs = 400;
    const maxRetries = 3;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const prompt = `You are an elite gourmet chef at Atria Feasty.
Generate a delicious, mouthwatering food description (max 2 sentences), highlight its main flavor profile (e.g. sweet, savory, tangy, fiery, robust), and provide 2-3 handcrafted premium beverage or side pairing recommendations (e.g. drinks, pickles, breads) for this dish:
Name: ${name}
Category: ${category}
Type: ${vegNonVeg || "Veg"}
Price: ₹${price || 150} INR.

Format your response strictly as JSON with these exactly matching keys:
"detailedDescription": "the descriptive sentences",
"flavorProfile": "e.g. Robust & Spicy, Creamy & Mild, Tangy & Refreshing",
"pairings": ["Pairing 1", "Pairing 2", "Pairing 3"],
"culinaryTips": "1 sentence chef secret tip"`;

        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                detailedDescription: { type: Type.STRING },
                flavorProfile: { type: Type.STRING },
                pairings: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                culinaryTips: { type: Type.STRING }
              },
              required: ["detailedDescription", "flavorProfile", "pairings", "culinaryTips"]
            }
          }
        });

        const text = response.text;
        if (!text) {
          throw new Error("Empty response from AI model.");
        }

        const data = JSON.parse(text);
        return res.json(data);
      } catch (error: any) {
        lastError = error;
        const errorMessage = error?.message || "";
        const errorStack = error?.stack || "";
        const isTransient = 
          errorMessage.includes("503") || 
          errorMessage.includes("UNAVAILABLE") || 
          errorMessage.includes("demand") ||
          errorStack.includes("503") ||
          errorStack.includes("UNAVAILABLE");

        // If it's a 503 high demand or transient error, retry after backoff
        if (isTransient && attempt < maxRetries) {
          console.log(`[Gemini Info] Model ${modelName} is busy/unavailable (attempt ${attempt}/${maxRetries}). Retrying in ${delayMs}ms due to: ${errorMessage}`);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          delayMs *= 2;
        } else {
          // If not transient, or we ran out of retries for this model, break to try the next model option
          break;
        }
      }
    }
  }

  // If we reach here, all model attempts and retries have components that timed out or failed
  console.log(`[Gemini Info] All model attempts failed or rate-limited. Serving chef fallback metadata for "${name}". Detail:`, lastError?.message || lastError);

  // Fallback if AI call fails or is unconfigured
  return res.json({
    detailedDescription: `An exquisite preparation of ${name} seasoned with fresh herbs, authentic spices, and prepared using our traditional culinary methods.`,
    flavorProfile: vegNonVeg === "Non-Veg" ? "Savory & Rich" : "Mild & Nutritious",
    pairings: [
      category === "Indian Foods" ? "Butter Naan & Sweet Mango Lassi" : "Sparkling Citrus Mocktail",
      "Chef's House Garden Salad"
    ],
    culinaryTips: "Garnish with freshly cut coriander leaves and a touch of lime juice."
  });
});

// Configure Vite middleware in development or serve static files in production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Atria Feasty RMS Server listening on http://localhost:${PORT}`);
  });
}

setupVite();
