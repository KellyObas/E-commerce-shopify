const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 79.99,
    rating: 4.5,
    reviews: 2847,
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Bluetooth 5.0",
      "Premium sound quality",
      "Foldable design"
    ],
    inStock: true
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 199.99,
    rating: 4.7,
    reviews: 1523,
    image: "https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Track your health and fitness goals with this advanced smartwatch. Features heart rate monitoring, GPS, and 7-day battery life.",
    features: [
      "Heart rate monitoring",
      "Built-in GPS",
      "7-day battery life",
      "Water resistant",
      "Sleep tracking"
    ],
    inStock: true
  },
  {
    id: 3,
    name: "Professional Camera",
    category: "Electronics",
    price: 1299.99,
    rating: 4.8,
    reviews: 892,
    image: "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Capture stunning photos with this professional-grade camera. 24MP sensor, 4K video recording, and interchangeable lenses.",
    features: [
      "24MP sensor",
      "4K video recording",
      "Interchangeable lenses",
      "WiFi connectivity",
      "Professional grade"
    ],
    inStock: true
  },
  {
    id: 4,
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 349.99,
    rating: 4.6,
    reviews: 1876,
    image: "https://images.pexels.com/photos/6480707/pexels-photo-6480707.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Premium ergonomic office chair with lumbar support, adjustable armrests, and breathable mesh back. Perfect for long work hours.",
    features: [
      "Lumbar support",
      "Adjustable armrests",
      "Breathable mesh",
      "360° swivel",
      "Weight capacity: 300lbs"
    ],
    inStock: true
  },
  {
    id: 5,
    name: "Modern Coffee Table",
    category: "Furniture",
    price: 189.99,
    rating: 4.4,
    reviews: 654,
    image: "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Elegant modern coffee table with tempered glass top and solid wood legs. Perfect centerpiece for your living room.",
    features: [
      "Tempered glass top",
      "Solid wood legs",
      "Easy assembly",
      "Modern design",
      "Dimensions: 48x24x18"
    ],
    inStock: true
  },
  {
    id: 6,
    name: "Leather Messenger Bag",
    category: "Fashion",
    price: 129.99,
    rating: 4.7,
    reviews: 2341,
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Handcrafted genuine leather messenger bag with multiple compartments. Perfect for work or travel.",
    features: [
      "Genuine leather",
      "Multiple compartments",
      "Adjustable strap",
      "Fits 15-inch laptop",
      "Handcrafted quality"
    ],
    inStock: true
  },
  {
    id: 7,
    name: "Designer Sunglasses",
    category: "Fashion",
    price: 159.99,
    rating: 4.5,
    reviews: 1087,
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Premium designer sunglasses with UV protection and polarized lenses. Style meets functionality.",
    features: [
      "UV400 protection",
      "Polarized lenses",
      "Designer frame",
      "Includes case",
      "Unisex design"
    ],
    inStock: true
  },
  {
    id: 8,
    name: "Running Shoes",
    category: "Fashion",
    price: 119.99,
    rating: 4.6,
    reviews: 3421,
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "High-performance running shoes with responsive cushioning and breathable upper. Built for comfort and speed.",
    features: [
      "Responsive cushioning",
      "Breathable upper",
      "Durable outsole",
      "Lightweight design",
      "Multiple sizes available"
    ],
    inStock: true
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    category: "Sports",
    price: 29.99,
    rating: 4.8,
    reviews: 5632,
    image: "https://images.pexels.com/photos/4992827/pexels-photo-4992827.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and eco-friendly.",
    features: [
      "24-hour cold retention",
      "12-hour heat retention",
      "BPA-free",
      "32oz capacity",
      "Leak-proof lid"
    ],
    inStock: true
  },
  {
    id: 10,
    name: "Yoga Mat Set",
    category: "Sports",
    price: 49.99,
    rating: 4.7,
    reviews: 2156,
    image: "https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Premium yoga mat with carrying strap and blocks. Non-slip surface and eco-friendly materials.",
    features: [
      "Non-slip surface",
      "Eco-friendly materials",
      "Includes carrying strap",
      "Extra thick padding",
      "Easy to clean"
    ],
    inStock: true
  },
  {
    id: 11,
    name: "Organic Green Tea",
    category: "Food",
    price: 24.99,
    rating: 4.6,
    reviews: 1876,
    image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Premium organic green tea from the finest tea gardens. Rich in antioxidants and natural flavor.",
    features: [
      "100% organic",
      "Rich in antioxidants",
      "50 tea bags",
      "Natural flavor",
      "Sustainably sourced"
    ],
    inStock: true
  },
  {
    id: 12,
    name: "Gourmet Coffee Beans",
    category: "Food",
    price: 34.99,
    rating: 4.9,
    reviews: 4231,
    image: "https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Freshly roasted gourmet coffee beans from premium arabica beans. Rich, smooth flavor with notes of chocolate.",
    features: [
      "100% arabica beans",
      "Freshly roasted",
      "1lb bag",
      "Medium roast",
      "Fair trade certified"
    ],
    inStock: true
  },
  {
    id: 13,
    name: "Wireless Keyboard and Mouse",
    category: "Electronics",
    price: 69.99,
    rating: 4.5,
    reviews: 2987,
    image: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Ergonomic wireless keyboard and mouse combo. Quiet keys and precise tracking for enhanced productivity.",
    features: [
      "Wireless connectivity",
      "Quiet keys",
      "Ergonomic design",
      "Long battery life",
      "Compatible with PC/Mac"
    ],
    inStock: true
  },
  {
    id: 14,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 89.99,
    rating: 4.7,
    reviews: 3654,
    image: "https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Waterproof portable speaker with 360° sound. Perfect for outdoor adventures and pool parties.",
    features: [
      "360° sound",
      "Waterproof IPX7",
      "20-hour battery",
      "Wireless connectivity",
      "Built-in microphone"
    ],
    inStock: true
  },
  {
    id: 15,
    name: "Standing Desk Converter",
    category: "Furniture",
    price: 279.99,
    rating: 4.6,
    reviews: 1234,
    image: "https://images.pexels.com/photos/7005226/pexels-photo-7005226.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Transform any desk into a standing desk. Adjustable height with smooth lifting mechanism and spacious work surface.",
    features: [
      "Adjustable height",
      "Smooth mechanism",
      "Spacious surface",
      "Easy assembly",
      "Supports dual monitors"
    ],
    inStock: true
  },
  {
    id: 16,
    name: "Cotton Bed Sheet Set",
    category: "Home",
    price: 79.99,
    rating: 4.8,
    reviews: 5421,
    image: "https://images.pexels.com/photos/1909791/pexels-photo-1909791.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Luxury 100% cotton bed sheet set. Soft, breathable, and wrinkle-resistant. Includes fitted sheet, flat sheet, and pillowcases.",
    features: [
      "100% cotton",
      "Queen size",
      "4-piece set",
      "Wrinkle-resistant",
      "Machine washable"
    ],
    inStock: true
  },
  {
    id: 17,
    name: "Essential Oil Diffuser",
    category: "Home",
    price: 39.99,
    rating: 4.7,
    reviews: 2876,
    image: "https://images.pexels.com/photos/4210374/pexels-photo-4210374.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Ultrasonic essential oil diffuser with LED lights. Create a relaxing atmosphere with your favorite scents.",
    features: [
      "Ultrasonic technology",
      "LED mood lights",
      "Auto shut-off",
      "Quiet operation",
      "300ml capacity"
    ],
    inStock: true
  },
  {
    id: 18,
    name: "Cookbook Collection",
    category: "Books",
    price: 44.99,
    rating: 4.9,
    reviews: 1567,
    image: "https://images.pexels.com/photos/1109197/pexels-photo-1109197.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Comprehensive cookbook collection with over 500 recipes. From quick weeknight meals to gourmet dishes.",
    features: [
      "500+ recipes",
      "Beautiful photography",
      "Step-by-step instructions",
      "Hardcover edition",
      "Perfect gift"
    ],
    inStock: true
  },
  {
    id: 19,
    name: "Electric Kettle",
    category: "Home",
    price: 54.99,
    rating: 4.6,
    reviews: 3421,
    image: "https://images.pexels.com/photos/6419127/pexels-photo-6419127.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Fast-boiling electric kettle with temperature control. Stainless steel construction and automatic shut-off.",
    features: [
      "1.7L capacity",
      "Temperature control",
      "Stainless steel",
      "Auto shut-off",
      "Fast boiling"
    ],
    inStock: true
  },
  {
    id: 20,
    name: "Resistance Band Set",
    category: "Sports",
    price: 34.99,
    rating: 4.7,
    reviews: 4532,
    image: "https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Complete resistance band set with 5 different resistance levels. Perfect for home workouts and physical therapy.",
    features: [
      "5 resistance levels",
      "Includes door anchor",
      "Carrying bag included",
      "Durable materials",
      "Exercise guide included"
    ],
    inStock: true
  }
];

const categories = [
  "All Categories",
  "Electronics",
  "Fashion",
  "Furniture",
  "Sports",
  "Food",
  "Home",
  "Books"
];
