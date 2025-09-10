//src/data/ingredients.js - Same as provided in your files but extended for all dish IDs
export const ingredientsData = {
  // Copy the exact ingredients data you provided
  ...{
    1: [
      { name: "Chicken", quantity: "500g" },
      { name: "Yogurt", quantity: "200ml" },
      { name: "Ginger-Garlic Paste", quantity: "2 tbsp" },
      { name: "Red Chili Powder", quantity: "1 tsp" },
      { name: "Garam Masala", quantity: "1 tsp" }
    ],
    2: [
      { name: "Paneer", quantity: "250g" },
      { name: "Yogurt", quantity: "100ml" },
      { name: "Ginger-Garlic Paste", quantity: "1 tbsp" },
      { name: "Red Chili Powder", quantity: "1/2 tsp" },
      { name: "Garam Masala", quantity: "1/2 tsp" }
    ],
    // ... continue with all your existing ingredients data
  },
  // Generate ingredients for all Kadhai Paneer variations (8-37)
  ...Object.fromEntries(
    Array.from({ length: 30 }, (_, i) => [
      i + 8,
      [
        { name: "Paneer", quantity: "250g" },
        { name: "Onions", quantity: "2 medium" },
        { name: "Capsicum", quantity: "1 large" },
        { name: "Tomatoes", quantity: "2 medium" },
        { name: "Garam Masala", quantity: "1 tsp" }
      ]
    ])
  )
};