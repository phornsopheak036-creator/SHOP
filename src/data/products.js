const products = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 49.99,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
    rating: 4.5,
    description: "Premium cotton white shirt perfect for any occasion. Breathable fabric with modern fit."
  },
  {
    id: 2,
    name: "Denim Jacket",
    price: 89.99,
    category: "jackets",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=500&fit=crop",
    rating: 5,
    description: "Classic denim jacket with a vintage wash. Durable and stylish for all seasons."
  },
  {
    id: 3,
    name: "Summer Dress",
    price: 64.99,
    category: "dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
    rating: 4.8,
    description: "Flowy summer dress in vibrant colors. Lightweight and comfortable for warm days."
  },
  {
    id: 4,
    name: "Casual Hoodie",
    price: 54.99,
    category: "hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    rating: 4.3,
    description: "Cozy cotton-blend hoodie with adjustable drawstring. Perfect for casual outings."
  },
  {
    id: 5,
    name: "Black Jeans",
    price: 69.99,
    category: "pants",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8wdkpvTCNUsQ4yjewy-SPM7vKX6xoK94UrQ&s",
    rating: 4.6,
    description: "Premium black denim jeans with stretch. Comfortable fit that lasts all day."
  },
  {
    id: 6,
    name: "Leather Jacket",
    price: 199.99,
    category: "jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    rating: 4.9,
    description: "Genuine leather jacket with classic design. Timeless piece for your wardrobe."
  },
  {
    id: 7,
    name: "Striped T-Shirt",
    price: 29.99,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=500&fit=crop",
    rating: 4.2,
    description: "Comfortable striped t-shirt in cotton blend. Casual everyday essential."
  },
  {
    id: 8,
    name: "Floral Maxi Dress",
    price: 79.99,
    category: "dresses",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6KRZYCAgBsMXptUYxMcOz3Czhuss9XkupzQ&s",
    rating: 4.7,
    description: "Elegant maxi dress with beautiful floral print. Perfect for special occasions."
  },
  {
    id: 9,
    name: "Gray Sweatpants",
    price: 44.99,
    category: "pants",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop",
    rating: 4.4,
    description: "Comfortable jogger-style sweatpants. Perfect for lounging or light workouts."
  },
  {
    id: 10,
    name: "Polo Shirt Navy",
    price: 39.99,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=500&fit=crop",
    rating: 4.6,
    description: "Classic navy polo shirt with contrast collar. Smart casual essential."
  },
  {
    id: 11,
    name: "Bomber Jacket",
    price: 129.99,
    category: "jackets",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
    rating: 4.7,
    description: "Trendy bomber jacket with ribbed cuffs. Street style meets comfort."
  },
  {
    id: 12,
    name: "Zip-Up Hoodie",
    price: 59.99,
    category: "hoodies",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop",
    rating: 4.5,
    description: "Full-zip hoodie with front pockets. Versatile layering piece for any season."
  },
  {
    id: 13,
    name: "Cocktail Dress",
    price: 94.99,
    category: "dresses",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop",
    rating: 4.9,
    description: "Elegant cocktail dress in rich fabric. Perfect for evening events and parties."
  },
  {
    id: 14,
    name: "Cargo Pants",
    price: 74.99,
    category: "pants",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop",
    rating: 4.3,
    description: "Utility-inspired cargo pants with multiple pockets. Functional and fashionable."
  },
  {
    id: 15,
    name: "Graphic Tee",
    price: 34.99,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop",
    rating: 4.1,
    description: "Trendy graphic t-shirt with bold print. Express your style with confidence."
  },
  {
    id: 16,
    name: "Puffer Jacket",
    price: 149.99,
    category: "jackets",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROol1htItBymdjIFE3tC6sepJNCl8Zw0t7pA&s",
    rating: 4.8,
    description: "Insulated puffer jacket for cold weather. Warm, lightweight, and water-resistant."
  },
  {
    id: 17,
    name: "Pullover Hoodie",
    price: 49.99,
    category: "hoodies",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    rating: 4.4,
    description: "Classic pullover hoodie in premium fleece. Ultimate comfort for everyday wear."
  },
  {
    id: 18,
    name: "Wrap Dress",
    price: 69.99,
    category: "dresses",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
    rating: 4.6,
    description: "Flattering wrap dress with tie waist. Versatile style for work or weekend."
  },
  {
    id: 19,
    name: "Chino Pants",
    price: 64.99,
    category: "pants",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop",
    rating: 4.5,
    description: "Classic chino pants in modern fit. Essential for smart-casual wardrobe."
  },
  {
    id: 20,
    name: "Henley Shirt",
    price: 42.99,
    category: "shirts",
    image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=400&h=500&fit=crop",
    rating: 4.3,
    description: "Long-sleeve henley with button placket. Comfortable layering piece for any season."
  }
];

export default products;
