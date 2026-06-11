import { FoodItem } from '../types';

// Unsplash premium food photography pool to rotate dynamically
const IMAGE_POOL = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400'
];

interface CategoryDef {
  category: string;
  isVegDefault: boolean;
  basePrice: number;
  prepTime: string;
  names: string[];
}

const CATEGORIES_DATA: CategoryDef[] = [
  {
    category: 'Indian Foods',
    isVegDefault: true,
    basePrice: 240,
    prepTime: '15 mins',
    names: [
      'Paneer Butter Masala', 'Palak Paneer', 'Dal Tadka', 'Dal Makhani', 'Butter Chicken',
      'Chicken Biryani', 'Veg Biryani', 'Kadai Paneer', 'Shahi Paneer', 'Chana Masala',
      'Malai Kofta', 'Aloo Gobi', 'Bhindi Masala', 'Mutton Rogan Josh', 'Mutton Biryani',
      'Navratan Korma', 'Egg Curry', 'Fish Curry', 'Prawn Masala', 'Chicken Tikka Masala',
      'Chicken Korma', 'Baingan Bharta', 'Methi Matar Malai', 'Egg Biryani', 'Aloo Methi'
    ]
  },
  {
    category: 'Tandoori Breads & Parathas',
    isVegDefault: true,
    basePrice: 50,
    prepTime: '7 mins',
    names: [
      'Tandoori Roti', 'Butter Roti', 'Plain Naan', 'Butter Naan', 'Garlic Naan',
      'Cheese Naan', 'Chili Garlic Naan', 'Peshawari Naan', 'Keema Naan', 'Laccha Paratha',
      'Pudina Paratha', 'Aloo Paratha', 'Paneer Paratha', 'Gobi Paratha', 'Onion Kulcha',
      'Amritsari Kulcha', 'Plain Kulcha', 'Bhatura', 'Poori', 'Missi Roti',
      'Romali Roti', 'Jowar Roti', 'Makki di Roti', 'Kerala Parotta', 'Mughlai Paratha'
    ]
  },
  {
    category: 'South Indian Specialties',
    isVegDefault: true,
    basePrice: 110,
    prepTime: '10 mins',
    names: [
      'Classic Plain Dosa', 'Masala Dosa', 'Mysore Masala Dosa', 'Plain Rava Dosa', 'Rava Masala Dosa',
      'Onion Rava Dosa', 'Ghee Roast Dosa', 'Paper Thin Dosa', 'Cheese Dosa', 'Paneer Dosa',
      'Chocolate Dosa', 'Podi Dosa', 'Steamed Idli', 'Fried Idli', 'Kanchipuram Idli',
      'Medu Vada', 'Sambar Vada', 'Rasa Vada', 'Onion Uttapam', 'Tomato Uttapam',
      'Mixed Veg Uttapam', 'Coconut Rava Khara Bath', 'Sweet Kesari Bath', 'Lemon Rice', 'Curd Rice'
    ]
  },
  {
    category: 'Indian Street Foods',
    isVegDefault: true,
    basePrice: 85,
    prepTime: '5 mins',
    names: [
      'Pani Puri', 'Sev Puri', 'Dahi Puri', 'Bhel Puri', 'Samosa Chaat',
      'Kachori Chaat', 'Papdi Chaat', 'Aloo Tikki Chaat', 'Pav Bhaji', 'Cheese Pav Bhaji',
      'Vada Pav', 'Cheese Vada Pav', 'Misal Pav', 'Chole Bhature', 'Chole Kulche',
      'Egg Bhurji Pav', 'Chicken Kathi Roll', 'Paneer Kathi Roll', 'Veg Spring Roll', 'Dabeli',
      'Mirchi Bajji', 'Gobi Manchurian Dry', 'Paneer Tikka Dry', 'Samosa', 'Bread Pakora'
    ]
  },
  {
    category: 'Italian Foods',
    isVegDefault: true,
    basePrice: 300,
    prepTime: '12 mins',
    names: [
      'Margherita Pizza', 'Farmhouse Pizza', 'Paneer Tikka Pizza', 'Pepperoni Pizza', 'Four Cheese Pizza',
      'BBQ Chicken Pizza', 'Garden Veggie Pizza', 'Mushroom Alfredo Pasta', 'Spicy Arabiatta Pasta', 'Penne Pesto Pasta',
      'Spaghetti Carbonara', 'Lasagna Bolognese', 'Vegetable Lasagna', 'Gnocchi in Sage Butter', 'Spinach Ricotta Ravioli',
      'Creamy Mushroom Risotto', 'Garlic Bread with Cheese', 'Bruschetta Toast', 'Minestrone Soup', 'Mac and Cheese',
      'Calzone', 'Eggplant Parmesan', 'Chicken Parmesan', 'Truffle Fries', 'Tiramisu Slices'
    ]
  },
  {
    category: 'Spanish Foods',
    isVegDefault: true,
    basePrice: 280,
    prepTime: '15 mins',
    names: [
      'Paella de Verduras', 'Seafood Paella', 'Chicken and Chorizo Paella', 'Patatas Bravas', 'Spanish Tortilla',
      'Garlic Prawns', 'Gazpacho Soup', 'Croquetas de Jamon', 'Croquetas de Setas', 'Churros with Chocolate',
      'Pan con Tomate', 'Pimientos de Padron', 'Calamari Romana', 'Crema Catalana', 'Empanadas de Carne',
      'Empanadas de Espinacas', 'Patatas Alinadas', 'Ensaladilla Rusa', 'Seafood Tapas', 'Queso Manchego Tapa',
      'Champignones al Ajillo', 'Escalivada', 'Patatas con Mojo', 'Pulpo a la Gallega', 'Albondigas'
    ]
  },
  {
    category: 'Arabian Foods',
    isVegDefault: false, // Default meat
    basePrice: 260,
    prepTime: '15 mins',
    names: [
      'Chicken Shawarma Wrap', 'Falafel Pocket Wrap', 'Hummus with Pita', 'Baba Ganoush', 'Tabbouleh Salad',
      'Fattoush Salad', 'Chicken Kabsa', 'Lamb Mandi', 'Shish Tawook Grill', 'Mutton Seekh Kebab',
      'Lamb Kofta', 'Falafel Platter', 'Garlic Toum Dip', 'Moutabal', 'Muhammara Spread',
      'Chicken Manakeesh', 'Cheese Manakeesh', 'Arabic Lentil Soup', 'Mansaf', 'Koshari Platter',
      'Kunafa Dessert', 'Baklava Assortment', 'Arabian Mint Tea', 'Chicken Shawarma Plate', 'Lamb Sambousek'
    ]
  },
  {
    category: 'Japanese Foods',
    isVegDefault: true,
    basePrice: 320,
    prepTime: '18 mins',
    names: [
      'Veg Cucumber Sushi Maki', 'Avocado Sushi Roll', 'California Roll', 'Salmon Nigiri Sushi', 'Tuna Maki Roll',
      'Shoyu Ramen Soup', 'Miso Ramen Bowl', 'Spicy Hakata Ramen', 'Tempura Platter', 'Chicken Katsu Curry',
      'Gyoza Dumplings', 'Chicken Yakitori Skewers', 'Okonomiyaki Pancake', 'Takoyaki Octopus Balls', 'Agedashi Tofu',
      'Edamame Pods', 'Seaweed Salad', 'Vegetable Udon Noodles', 'Chicken Teriyaki Bowl', 'Beef Donburi',
      'Matcha Green Tea Mochi', 'Dorayaki Sweet Pancakes', 'Sashimi Platter', 'Yasai Tempura', 'Chicken Donburi'
    ]
  },
  {
    category: 'Chinese Foods',
    isVegDefault: true,
    basePrice: 200,
    prepTime: '12 mins',
    names: [
      'Veg Fried Rice', 'Egg Fried Rice', 'Chicken Fried Rice', 'Schezwan Fried Rice', 'Veg Hakka Noodles',
      'Chicken Hakka Noodles', 'Schezwan Chicken Noodles', 'Veg Manchurian Gravy', 'Gobi Manchurian Gravy', 'Chili Paneer Dry',
      'Chili Chicken Gravy', 'Honey Chili Potatoes', 'Spring Rolls', 'Steamed Momos', 'Fried Momos',
      'Schezwan Veg Momos', 'Hot and Sour Soup', 'Manchow Soup', 'Sweet and Sour Chicken', 'Kung Pao Chicken',
      'Mapo Tofu', 'Stir Fry Veggies', 'Hakka Chili Mushrooms', 'Chicken Manchurian Dry', 'American Chop Suey'
    ]
  },
  {
    category: 'Desserts',
    isVegDefault: true,
    basePrice: 120,
    prepTime: '5 mins',
    names: [
      'Gulab Jamun', 'Rasmalai', 'Gajar ka Halwa', 'Kheer', 'Royal Rose Falooda', 
      'Mango Kesar Falooda', 'Dry Fruit Spl Falooda', 'Premium Rabri Falooda', 'Chocolate Lava Cake', 
      'Red Velvet Pastry', 'New York Cheesecake', 'Chocolate Brownie', 'Saffron Shahi Tukda',
      'Double Ka Meetha', 'Jalebi with Rabri', 'Mysore Pak Premium', 'Rasgulla', 'Sandesh',
      'Mishti Doi', 'Panna Cotta', 'Creme Brulee', 'Apple Pie with Cream', 'Choco Chip Muffin',
      'Sizzling Brownie', 'Mango Panna Cotta', 'Walnut Fudge', 'Coconut Barfi', 'Kaju Katli',
      'Tiramisu Classic Slice', 'French Macaron Platter'
    ]
  },
  {
    category: 'Ice Creams',
    isVegDefault: true,
    basePrice: 95,
    prepTime: '3 mins',
    names: [
      'Butterscotch Cup', 'Mango Premium Scoop', 'Vanilla Bean Scoop', 'Swiss Chocolate', 'Strawberry Delight',
      'Cookies & Cream', 'Mint Chocolate Chip', 'Roasted Almond', 'Tender Coconut', 'Belgian Dark Chocolate',
      'Pistachio Royal', 'Blackcurrant Bliss', 'Kesar Pista', 'Chunky Monkey', 'Caramel Macchiato',
      'Mocha Almond Fudge', 'Cotton Candy Magic', 'Bubblegum Pop', 'Blueberry Ripple', 'Pineapple Freeze',
      'Fig & Honey', 'Tuti Fruity Traditional', 'Royal Rajbhog', 'Pan Kulfi Scoop', 'Sitaphal Cremosa'
    ]
  },
  {
    category: 'Juices',
    isVegDefault: true,
    basePrice: 100,
    prepTime: '4 mins',
    names: [
      'Watermelon Pressed Juice', 'Fresh Mint Lemonade', 'Orange Pulp Juice', 'Sweet Mango Lassi', 
      'Rose Pistachio Lassi', 'Salted Mint Lassi', 'Kesar Almond Lassi', 'Masala Butter Milk', 'Cold Coffee', 
      'Iced Caramel Macchiato', 'Virgin Mojito', 'Classic Strawberry Colada', 'Blue Lagoon Mocktail', 
      'Apple & Beetroot Elixir', 'Pineapple Paradise Juice', 'Kiwi Lime Cool', 'Pomegranate Premium Nectar', 
      'Brazilian Lemonade (International)', 'Moroccan Mint Lime Juice (International)', 'Egyptian Hibiscus Tea (International)', 
      'Belgian Chocolate Milkshake', 'Creamy Strawberry Milkshake', 'Oreo Cookies Overloaded Shake', 
      'Royal Badam Saffron Milkshake', 'Avocado Super Smoothie'
    ]
  }
];

function generateDescription(name: string, category: string): string {
  if (category === 'Indian Foods') {
    return `An authentic preparation of ${name} blended with hand-ground spices and organic ingredients prepared by our expert kitchen chefs.`;
  } else if (category === 'Tandoori Breads & Parathas') {
    return `Freshly rolled ${name}, baked to golden perfection inside our hot clay tandoor oven, brushed with pure butter.`;
  } else if (category === 'South Indian Specialties') {
    return `Freshly stone-ground fermented batter crafted into light ${name}. Served with delicious sambar and homemade coconut chutney.`;
  } else if (category === 'Indian Street Foods') {
    return `Mouth-watering, savory street preparation of traditional ${name}, bursting with sweet, sour, tangy, and robust flavors.`;
  } else if (category === 'Italian Foods') {
    return `Gourmet Italian dish of cooked ${name} with rich garden herbs, pure Mozzarella, and artisanal olive oil seasoning.`;
  } else if (category === 'Spanish Foods') {
    return `Traditional homestyle Spanish recipe of cooked ${name} capturing the true spirit and rich saffron-garlic aromas of Madrid.`;
  } else if (category === 'Arabian Foods') {
    return `Delightful Middle Eastern delicacy of spiced ${name}, infused with cardamoms, seasoned marinade, and homemade creamy garlic dips.`;
  } else if (category === 'Japanese Foods') {
    return `Carefully crafted and authentic Japanese style ${name}, featuring high quality ingredients, nori wraps, or rich miso soy broth.`;
  } else if (category === 'Chinese Foods') {
    return `Wok-fried and seasoned high-heat Chinese classic of ${name}, garnished with fresh scallions and rich soya sauces.`;
  } else if (category === 'Desserts') {
    return `Delectable sweet creation of sweet ${name}, infused with pure vanilla, saffron-cardamom syrups, or melted rich cocoa.`;
  } else if (category === 'Ice Creams') {
    return `Thick, rich, and velvety premium ice cream of delicious ${name}, churned to an exceptionally smooth consistency.`;
  } else {
    return `Thirst-quenching, fresh squeezed, and refreshing beverage of ${name}, rich in vitamins and clean hydration energy.`;
  }
}

// Handpicked high-fidelity culinary photography mapped by food category or dish keywords
function getAccurateFoodImage(name: string, category: string): string {
  const norm = name.toLowerCase();
  
  // 1. Pizzas
  if (norm.includes('pizza') || norm.includes('calzone')) {
    return 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400';
  }
  // 2. Pasta / Spaghetti / Lasagna / Penne
  if (norm.includes('pasta') || norm.includes('spaghetti') || norm.includes('lasagna') || norm.includes('penne') || norm.includes('ravioli') || norm.includes('mac and cheese') || norm.includes('gnocchi') || norm.includes('risotto')) {
    if (norm.includes('lasagna')) {
      return 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&q=80&w=400';
    }
    return 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80&w=400';
  }
  // 3. Garlic Bread / Bruschetta
  if (norm.includes('garlic bread') || norm.includes('bruschetta') || norm.includes('pan con tomate')) {
    return 'https://images.unsplash.com/photo-1573145856828-f1001cc033e3?auto=format&fit=crop&q=80&w=400';
  }
  // 4. Paella
  if (norm.includes('paella')) {
    return 'https://images.unsplash.com/photo-1534080391025-a77d018f3eba?auto=format&fit=crop&q=80&w=400';
  }
  // 5. Patatas Bravas / Fries / Appetizers
  if (norm.includes('fries') || norm.includes('bravas') || norm.includes('croquetas') || norm.includes('tapas') || norm.includes('croqueta')) {
    return 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400';
  }
  // 6. Churros / Catalana / Sweet tapas
  if (norm.includes('churros') || norm.includes('catalana') || norm.includes('baklava') || norm.includes('kunafa')) {
    return 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=400';
  }
  // 7. Salads / Gazpacho / Soups
  if (norm.includes('salad') || norm.includes('gazpacho') || norm.includes('soup') || norm.includes('tabbouleh') || norm.includes('fattoush')) {
    return 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=400';
  }
  // 8. Shawarma / Falafel / Hummus wrap
  if (norm.includes('wrap') || norm.includes('shawarma') || norm.includes('pocket') || norm.includes('kathi roll') || norm.includes('spring roll') || norm.includes('roll')) {
    return 'https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&q=80&w=400';
  }
  // 9. Hummus / Baba Ganoush / Moutabal / Spreads
  if (norm.includes('hummus') || norm.includes('ganoush') || norm.includes('moutabal') || norm.includes('muhammara') || norm.includes('spread')) {
    return 'https://images.unsplash.com/photo-1577906096429-f73ac1835240?auto=format&fit=crop&q=80&w=400';
  }
  // 10. Falafel
  if (norm.includes('falafel')) {
    return 'https://images.unsplash.com/photo-1547058886-af77813becc5?auto=format&fit=crop&q=80&w=400';
  }
  // 11. Kebabs / Shish / Seekh / Tikka skewers / Yakitori / Meat skewers
  if (norm.includes('kebab') || norm.includes('skewers') || norm.includes('shish') || norm.includes('seekh') || norm.includes('kofta') || norm.includes('yakitori') || norm.includes('tikka dry') || norm.includes('tikka masala')) {
    return 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400';
  }
  // 12. Sushi / Maki / Nigiri / Sashimi
  if (norm.includes('sushi') || norm.includes('maki') || norm.includes('nigiri') || norm.includes('sashimi') || norm.includes('california roll')) {
    return 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400';
  }
  // 13. Ramen / Noodles / Soup bowl
  if (norm.includes('ramen') || norm.includes('udon') || norm.includes('noodles') || norm.includes('chop suey')) {
    return 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400';
  }
  // 14. Dumplings / Gyoza / Momos
  if (norm.includes('gyoza') || norm.includes('dumpling') || norm.includes('momos') || norm.includes('momo') || norm.includes('takoyaki')) {
    return 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=400';
  }
  // 15. Tempura
  if (norm.includes('tempura')) {
    return 'https://images.unsplash.com/photo-1615361965005-0884ac91391f?auto=format&fit=crop&q=80&w=400';
  }
  // 16. Curries / Indian Paneer / Chana Masala / Vegetable Gravy with sauce
  if (norm.includes('paneer') || norm.includes('kofta') || norm.includes('masala') || norm.includes('makhani') || norm.includes('dal') || norm.includes('curry') || norm.includes('gobi') || norm.includes('aloo') || norm.includes('bharta') || norm.includes('tadka') || norm.includes('korma') || norm.includes('gravy') || norm.includes('chole') || norm.includes('bhaji') || norm.includes('misal')) {
    if (norm.includes('chicken') || norm.includes('mutton') || norm.includes('fish') || norm.includes('prawn') || norm.includes('egg') || norm.includes('meat')) {
      return 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=400'; // Non-Veg Curry
    }
    return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=400'; // Veg Paneer Curry
  }
  // 17. Biryani / Pulao / Fried Rice / Rice-based main courses
  if (norm.includes('biryani') || norm.includes('pulao') || norm.includes('fried rice') || norm.includes('rice') || norm.includes('donburi') || norm.includes('mandi') || norm.includes('kabsa') || norm.includes('mansaf') || norm.includes('koshari')) {
    return 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400';
  }
  // 18. Tandoori Breads / Kerala Parotta / Parathas / Naan / Kulchas
  if (norm.includes('naan') || norm.includes('roti') || norm.includes('paratha') || norm.includes('parotta') || norm.includes('kulcha') || norm.includes('bhatura') || norm.includes('poori') || norm.includes('manakeesh')) {
    if (norm.includes('paratta') || norm.includes('parotta')) {
      return 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=400';
    }
    return 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=400';
  }
  // 19. Dosas / Uttapams
  if (norm.includes('dosa') || norm.includes('uttapam') || norm.includes('roast')) {
    return 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&q=80&w=400';
  }
  // 20. Idlis / Vada
  if (norm.includes('idli') || norm.includes('vada') || norm.includes('bath')) {
    if (norm.includes('vada')) {
      return 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=400';
    }
    return 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=400';
  }
  // 21. Indian Street Chaat / Samosa / Street Bites
  if (norm.includes('puri') || norm.includes('bhel') || norm.includes('chaat') || norm.includes('pav') || norm.includes('samosa') || norm.includes('pakora') || norm.includes('bajji') || norm.includes('dabeli')) {
    return 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=400';
  }
  // 22. Indian Sweet / Gulab Jamun / Rabri / Kheer / Rasmalai
  if (norm.includes('jamun') || norm.includes('rasmalai') || norm.includes('halwa') || norm.includes('kheer') || norm.includes('jalebi') || norm.includes('rasgulla') || norm.includes('sandesh') || norm.includes('rabri') || norm.includes('doi')) {
    return 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=80&w=400';
  }
  // 23. Cake / Lava Cake / Brownie / Pastry / Custom bakes
  if (norm.includes('cake') || norm.includes('pastry') || norm.includes('brownie') || norm.includes('muffin') || norm.includes('fudge') || norm.includes('cheesecake') || norm.includes('macaron') || norm.includes('tiramisu')) {
    if (norm.includes('tiramisu')) {
      return 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400';
    }
    if (norm.includes('macaron')) {
      return 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&q=80&w=400';
    }
    if (norm.includes('brownie') || norm.includes('lava')) {
      return 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=400';
    }
    return 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400';
  }
  // 24. Ice creams / Scoops
  if (category === 'Ice Creams' || norm.includes('scoop') || norm.includes('kulfi') || norm.includes('ice cream') || norm.includes('cream')) {
    return 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=400';
  }
  // 25. Juices / Lemonade / Cold Drinks / Falooda / Lassi / Milkshakes
  if (category === 'Juices' || norm.includes('juice') || norm.includes('lemonade') || norm.includes('lassi') || norm.includes('mojito') || norm.includes('fizz') || norm.includes('colada') || norm.includes('tea') || norm.includes('smoothie') || norm.includes('shake') || norm.includes('beverage') || norm.includes('water') || norm.includes('falooda') || norm.includes('faluda')) {
    if (norm.includes('coffee') || norm.includes('macchiato')) {
      return 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=400';
    }
    if (norm.includes('falooda') || norm.includes('faluda')) {
      return 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=400';
    }
    if (norm.includes('shake') || norm.includes('smoothie') || norm.includes('milkshake')) {
      return 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400';
    }
    if (norm.includes('lassi')) {
      return 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=400';
    }
    if (norm.includes('international') || norm.includes('brazilian') || norm.includes('moroccan') || norm.includes('egyptian')) {
      return 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=400';
    }
    return 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400';
  }

  // Fallback category matching
  if (category === 'Indian Foods') return 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=400';
  if (category === 'Italian Foods') return 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400';
  if (category === 'Spanish Foods') return 'https://images.unsplash.com/photo-1534080391025-a77d018f3eba?auto=format&fit=crop&q=80&w=400';
  if (category === 'Japanese Foods') return 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=400';
  if (category === 'Chinese Foods') return 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400';
  if (category === 'Arabian Foods') return 'https://images.unsplash.com/photo-1547058886-af77813becc5?auto=format&fit=crop&q=80&w=400';
  
  // Rotating generic fallback pool
  return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400';
}

function generateInitialFoodItems(): FoodItem[] {
  const items: FoodItem[] = [];
  let uniqueIdCounter = 1;

  for (const cat of CATEGORIES_DATA) {
    cat.names.forEach((name, index) => {
      // Determine if Veg or Non-Veg
      let vegNonVeg: 'Veg' | 'Non-Veg' = cat.isVegDefault ? 'Veg' : 'Non-Veg';
      
      const lowerName = name.toLowerCase();
      if (lowerName.includes('chicken') || lowerName.includes('lamb') || lowerName.includes('mutton') || lowerName.includes('egg') || lowerName.includes('seafood') || lowerName.includes('fish') || lowerName.includes('prawn') || lowerName.includes('pepperoni') || lowerName.includes('beef') || lowerName.includes('salmon') || lowerName.includes('octopus') || lowerName.includes('bacon') || lowerName.includes('keema') || lowerName.includes('sashimi')) {
        vegNonVeg = 'Non-Veg';
      }

      // Slightly vary the price according to the item index so they are unique
      const priceOffset = (index % 5) * 15;
      const price = cat.basePrice + priceOffset;

      // Unique rating between 4.3 and 4.9
      const rating = parseFloat((4.3 + ((index * 7) % 7) * 0.1).toFixed(1));

      // Get accurate image matching the dish category/name keywords
      const image = getAccurateFoodImage(name, cat.category);

      items.push({
        id: `dish-${uniqueIdCounter}`,
        name,
        category: cat.category,
        description: generateDescription(name, cat.category),
        price,
        image,
        rating,
        availabilityStatus: 'Available',
        preparationTime: cat.prepTime,
        vegNonVeg
      });

      uniqueIdCounter++;
    });
  }

  return items;
}

export const INITIAL_FOOD_ITEMS: FoodItem[] = generateInitialFoodItems();
