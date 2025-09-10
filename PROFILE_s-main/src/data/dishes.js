//src/data/dishes.js
export const dishesData = [
  // STARTER dishes
  {
    id: 1,
    name: "Tandoori Chicken",
    description: "Tandoori chicken is a dish made from chicken marinated in yogurt and spices",
    mealType: "STARTER",
    type: "NON-VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Paneer Tikka",
    description: "Grilled paneer cubes marinated in spices and yogurt",
    mealType: "STARTER",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Chicken Wings",
    description: "Spicy chicken wings with herbs and spices",
    mealType: "STARTER",
    type: "NON-VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Vegetable Spring Rolls",
    description: "Crispy spring rolls filled with fresh vegetables",
    mealType: "STARTER",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300&h=300&fit=crop"
  },

  // MAIN COURSE dishes (including all the Kadhai Paneer variations from your JSON)
  {
    id: 5,
    name: "Dal Makhani",
    description: "Punjab region.....Read More",
    mealType: "MAIN COURSE",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "Dal makhani is originating from India ",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=300&fit=crop"
  },
  {
    id: 6,
    name: "Butter Chicken",
    description: "Tender chicken in rich tomato....Read More",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300&h=300&fit=crop"
  },
  {
    id: 7,
    name: "Palak Paneer",
    description: "Cottage in creamy spinach gravy.....Read More",
    mealType: "MAIN COURSE",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop"
  },
  // Adding all the Kadhai Paneer variations (1-30 from your JSON data)
  ...Array.from({ length: 30 }, (_, i) => ({
    id: i + 8,
    name: `Kadhai Paneer ${i + 1}`,
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    mealType: "MAIN COURSE",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=300&fit=crop"
  })),

  // DESSERT dishes
  {
    id: 38,
    name: "Gulab Jamun",
    description: "Sweet dumplings in sugar syrup",
    mealType: "DESSERT",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop"
  },
  {
    id: 39,
    name: "Fried Avocado Tacos",
    description: "Panko fried avocado, Mayo, Panko fried avocado, Mayo, Panko fried avocado",
    mealType: "DESSERT",
    type: "VEG",
    categoryId: 2,
    category: {
      id: 2,
      name: "Mexican",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop"
  },
  {
    id: 40,
    name: "Chocolate Ice Cream",
    description: "Rich and creamy chocolate ice cream",
    mealType: "DESSERT",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=300&fit=crop"
  },
  {
    id: 41,
    name: "Cabbage Kulfi",
    description: "Traditional Indian frozen dessert",
    mealType: "DESSERT",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300&h=300&fit=crop"
  },

  // SIDES dishes
  {
    id: 42,
    name: "Cabbage",
    description: "Cabbage, comprising several cultivars of Brassica oleracea, is a leafy green",
    mealType: "SIDES",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300&h=300&fit=crop"
  },
  {
    id: 43,
    name: "Naan",
    description: "Soft and fluffy Indian bread",
    mealType: "SIDES",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300&h=300&fit=crop"
  },
  {
    id: 44,
    name: "Jeera Rice",
    description: "Fragrant basmati rice cooked with cumin seeds",
    mealType: "SIDES",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300&h=300&fit=crop"
  },
  {
    id: 45,
    name: "Raita",
    description: "Yogurt based side dish with cucumber and spices",
    mealType: "SIDES",
    type: "VEG",
    categoryId: 1,
    category: {
      id: 1,
      name: "North Indian",
      image: "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png"
    },
    image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?w=300&h=300&fit=crop"
  }
];