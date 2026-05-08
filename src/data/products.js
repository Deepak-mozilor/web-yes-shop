// src/data/products.js

export const productsData = [
  {
    id: "custom-1", 
    title: "Premium Men's Hoodie",
    price: 59.99,
    category: "men",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    description: "A comfortable, thick cotton hoodie perfect for chilly evenings.",
    colors: ["Black", "Heather Grey", "Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    features: [
      "Heavyweight 400gsm cotton",
      "Fleece-lined interior",
      "Kangaroo pocket",
      "Pre-shrunk fabric"
    ]
  },
  {
    id: "custom-2",
    title: "Wireless Noise-Cancelling Headphones",
    price: 249.99,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
    description: "Immerse yourself in music with industry-leading active noise cancellation.",
    colors: ["Matte Black", "Silver"],
    sizes: [], // Electronics don't have sizes
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life",
      "Bluetooth 5.2",
      "Built-in microphone"
    ]
  },
  // --- NEW SHOE PRODUCTS START HERE ---
  {
    id: "shoe-1",
    title: "ProKnit Running Sneakers",
    price: 129.99,
    category: "shoes",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    description: "Lightweight, breathable, and designed for maximum energy return on your daily runs.",
    discount: "15% OFF", // Added a discount so it shows up in your Featured Products!
    colors: ["Crimson Red", "Obsidian Black", "Optic White"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    features: [
      "Breathable knit upper",
      "Responsive foam midsole",
      "Carbon rubber outsole",
      "Removable cushioned insole"
    ]
  },
  {
    id: "shoe-2",
    title: "Classic Leather Chelsea Boots",
    price: 149.99,
    category: "shoes",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80",
    description: "Timeless style meets modern comfort. Crafted from premium full-grain leather for durability and elegance.",
    colors: ["Chestnut Brown", "Midnight Black"],
    sizes: ["8", "9", "10", "11"],
    features: [
      "Premium full-grain leather",
      "Elastic side panels for easy slip-on",
      "Durable rubber traction sole",
      "Water-resistant finish"
    ]
  },
  {
    id: "shoe-3",
    title: "Vintage High-Top Canvas Sneakers",
    price: 65.00,
    category: "shoes",
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80",
    description: "An iconic silhouette with upgraded arch support for all-day streetwear comfort.",
    colors: ["Olive Green", "Classic White", "Mustard Yellow"],
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    features: [
      "Heavy-duty canvas construction",
      "Enhanced arch support",
      "Reinforced rubber toe cap",
      "Metal eyelets"
    ]
  }
];