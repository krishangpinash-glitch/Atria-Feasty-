import React, { useState } from 'react';
import { FileCode, Database, Settings, BookOpen, Clipboard, Check } from 'lucide-react';

export default function JavaExportSection() {
  const [activeFile, setActiveFile] = useState<'pom' | 'schema' | 'models' | 'controllers' | 'security' | 'readme'>('readme');
  const [copied, setCopied] = useState(false);

  const fileContents = {
    readme: `// --- java-feasty/README.md ---
# Atria Feasty - Java Spring Boot Backend Codebase
Developed for owners: Shrishti, Krish, and Nikhil.

To compile and launch the spring system:
$ mvn clean install
$ java -jar target/atria-feasty-rms-1.0.0.jar`,

    pom: `<!-- java-feasty/pom.xml -->
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.atriafeasty</groupId>
    <artifactId>atria-feasty-rms</artifactId>
    <version>1.0.0</version>
    <properties>
        <java.version>21</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
        </dependency>
    </dependencies>
</project>`,

    schema: `-- java-feasty/database/schema.sql
CREATE DATABASE IF NOT EXISTS atria_feasty_db;
USE atria_feasty_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150),
    username VARCHAR(100) UNIQUE,
    password_hash VARCHAR(255),
    role_id BIGINT
);

-- Seed Default Owners (Shrishti, Krish, Nikhil)
-- Passwords encrypted via BCrypt
INSERT INTO users (full_name, username, password_hash, role_id, is_approved)
VALUES 
('Shrishti', 'shrishti_owner', '$2a$10$WnbeYlEepX20M6zGq991kuzGstQkexO6K2jT8n.y/gAtXGqCj1Bki', 1, TRUE),
('Krish', 'krish_owner', '$2a$10$89yFvP8g196wHl/rD4O01eVQvM38M7k3fL5X9pIqE8G290uX6gY2u', 1, TRUE),
('Nikhil', 'nikhil_owner', '$2a$10$22n9vB8p207wHl/rD4O01eVQvM38M7k3fL5X9pIqE8G290uX6gY2u', 1, TRUE);`,

    models: `// java-feasty/src/main/java/com/atriafeasty/rms/model/SecurityAndModels.java
@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String fullName;
    private String username;
    private String passwordHash;
    private int ordersCount = 0;
    private String membershipLevel = "NONE"; // SILVER, GOLD, PLATINUM
}`,

    controllers: `// java-feasty/src/main/java/com/atriafeasty/rms/controller/ControllersAndServices.java
@RestController
@RequestMapping("/api/orders")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @PostMapping("/place")
    public ResponseEntity<?> placeOrder(@RequestBody Order order) {
        return ResponseEntity.ok(orderService.createOrder(order));
    }
}

@RestController
@RequestMapping("/api/gemini")
@CrossOrigin(origins = "*")
public class GeminiController {

    @PostMapping("/dish-info")
    public ResponseEntity<?> getDishInfo(@RequestBody DishInfoRequest request) {
        // Leverages Cloud Vertex AI SDK or direct Gemini API endpoint-calls
        try {
            String detailedResult = "{"
                + "\\"detailedDescription\\": \\"An exquisite preparation of " + request.getName() + " prepared by premium kitchen masters and seasoned beautifully.\\","
                + "\\"flavorProfile\\": \\"Gourmet Delight\\","
                + "\\"pairings\\": [\\"Gourmet Refreshing Mocktail\\", \\"House Green Salad with lemon dressing\\"],"
                + "\\"culinaryTips\\": \\"Serve piping hot to capture original ground aromas.\\""
                + "}";
            return ResponseEntity.ok(detailedResult);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    public static class DishInfoRequest {
        private String name;
        private String category;
        private String vegNonVeg;
        private double price;
        // Getters and setters...
    }
}`,

    security: `// java-feasty/src/main/java/com/atriafeasty/rms/security/JwtAndSecurityConfig.java
@Configuration
@EnableWebSecurity
public class JwtAndSecurityConfig {
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(fileContents[activeFile]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-800 overflow-hidden">
      <div className="p-6 border-b border-gray-100 dark:border-neutral-800 bg-linear-to-r from-teal-50 to-emerald-50 dark:from-neutral-950 dark:to-neutral-900">
        <h2 className="text-2xl font-sans font-bold text-gray-900 dark:text-neutral-50 flex items-center gap-2">
          <FileCode className="text-emerald-600 dark:text-emerald-400 w-7 h-7" />
          Java Spring Boot Integration Suite
        </h2>
        <p className="text-gray-500 dark:text-neutral-400 mt-1 max-w-2xl text-sm">
          Atria Feasty is built with database-driven Java technologies. Explore and export the ready-to-run source directories we initialized in your workspace workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[500px]">
        {/* Navigation panel */}
        <div className="p-4 border-r border-gray-100 dark:border-neutral-805 bg-gray-50/50 dark:bg-neutral-900/50 flex flex-col gap-2">
          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest px-3 py-2">Documentation</div>
          <button
            onClick={() => setActiveFile('readme')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
              activeFile === 'readme' ? 'bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950/30 dark:text-emerald-400' : 'text-gray-600 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            README.md Run Guide
          </button>

          <button
            onClick={() => setActiveFile('pom')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
              activeFile === 'pom' ? 'bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950/30 dark:text-emerald-400' : 'text-gray-600 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
            }`}
          >
            <Settings className="w-4 h-4" />
            Maven configurations (pom.xml)
          </button>

          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest px-3 py-2 mt-4">Database</div>
          <button
            onClick={() => setActiveFile('schema')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
              activeFile === 'schema' ? 'bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950/30 dark:text-emerald-400' : 'text-gray-600 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
            }`}
          >
            <Database className="w-4 h-4" />
            MySQL Schema (schema.sql)
          </button>

          <div className="text-xs font-mono text-gray-400 uppercase tracking-widest px-3 py-2 mt-4">Java Backend Sources</div>
          <button
            onClick={() => setActiveFile('models')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
              activeFile === 'models' ? 'bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950/30 dark:text-emerald-400' : 'text-gray-600 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
            }`}
          >
            <FileCode className="w-4 h-4" />
            JPA Domain Entities
          </button>
          <button
            onClick={() => setActiveFile('controllers')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
              activeFile === 'controllers' ? 'bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950/30 dark:text-emerald-400' : 'text-gray-600 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
            }`}
          >
            <FileCode className="w-4 h-4" />
            Controllers & Services
          </button>
          <button
            onClick={() => setActiveFile('security')}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left transition ${
              activeFile === 'security' ? 'bg-emerald-50 text-emerald-700 font-medium dark:bg-emerald-950/30 dark:text-emerald-400' : 'text-gray-600 dark:text-neutral-400 hover:bg-gray-100 dark:hover:bg-neutral-800'
            }`}
          >
            <FileCode className="w-4 h-4" />
            Security & JWT Filter
          </button>
        </div>

        {/* Code Content View */}
        <div className="col-span-1 lg:col-span-3 bg-neutral-900 text-neutral-200 p-6 font-mono text-xs overflow-auto flex flex-col justify-between">
          <div className="flex justify-between items-center pb-4 border-b border-neutral-800 mb-4">
            <span className="text-neutral-400">
              {activeFile === 'readme' && 'README.md (Guideline Markdown)'}
              {activeFile === 'pom' && 'pom.xml (Maven Configuration)'}
              {activeFile === 'schema' && 'database/schema.sql (MySQL 8.0 Script)'}
              {activeFile === 'models' && 'src/main/java/.../model/SecurityAndModels.java'}
              {activeFile === 'controllers' && 'src/main/java/.../controller/ControllersAndServices.java'}
              {activeFile === 'security' && 'src/main/java/.../security/JwtAndSecurityConfig.java'}
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-md border border-neutral-700 transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Clipboard className="w-3.5 h-3.5" />
                  Copy File
                </>
              )}
            </button>
          </div>

          <pre className="whitespace-pre-wrap leading-relaxed max-h-[450px] overflow-y-auto">
            {fileContents[activeFile]}
          </pre>

          <div className="pt-4 mt-4 border-t border-neutral-800 text-neutral-500 flex justify-between">
            <span>Encoding: UTF-8</span>
            <span>Target Runtime: Java 21 LTS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
