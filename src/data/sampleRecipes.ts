import pastaImage from "@/assets/pasta-recipe.jpg";
import saladImage from "@/assets/salad-recipe.jpg";
import cakeImage from "@/assets/cake-recipe.jpg";

export const sampleRecipes = [
  {
    id: "1",
    title: "Classic Spaghetti Carbonara",
    description: "Creamy, authentic Italian pasta with eggs, cheese, and pancetta. A timeless comfort food recipe.",
    image: pastaImage,
    cookTime: 20,
    servings: 4,
    category: "Italian",
    difficulty: "Medium" as const,
    ingredients: [
      "400g spaghetti",
      "200g pancetta or guanciale",
      "4 large eggs",
      "100g Pecorino Romano cheese",
      "Black pepper",
      "Salt"
    ],
    instructions: [
      "Bring a large pot of salted water to boil and cook spaghetti al dente",
      "Meanwhile, cut pancetta into small cubes and cook until crispy",
      "Whisk eggs with grated Pecorino and black pepper",
      "Drain pasta, reserving 1 cup pasta water",
      "Toss hot pasta with pancetta, then egg mixture off heat",
      "Add pasta water gradually until creamy. Serve immediately"
    ]
  },
  {
    id: "2",
    title: "Fresh Greek Salad",
    description: "Light and refreshing Mediterranean salad with crisp vegetables, feta cheese, and olive oil dressing.",
    image: saladImage,
    cookTime: 15,
    servings: 6,
    category: "Salad",
    difficulty: "Easy" as const,
    ingredients: [
      "3 large tomatoes",
      "1 cucumber",
      "1 red onion",
      "200g feta cheese",
      "Kalamata olives",
      "Extra virgin olive oil",
      "Red wine vinegar",
      "Fresh oregano"
    ],
    instructions: [
      "Cut tomatoes into wedges and cucumber into thick slices",
      "Slice red onion thinly",
      "Arrange vegetables on a platter",
      "Crumble feta cheese over vegetables",
      "Add olives and sprinkle with oregano",
      "Drizzle with olive oil and vinegar just before serving"
    ]
  },
  {
    id: "3",
    title: "Decadent Chocolate Cake",
    description: "Rich, moist chocolate cake with velvety frosting. Perfect for special occasions and celebrations.",
    image: cakeImage,
    cookTime: 60,
    servings: 12,
    category: "Dessert",
    difficulty: "Hard" as const,
    ingredients: [
      "200g dark chocolate",
      "200g butter",
      "200g sugar",
      "4 eggs",
      "150g flour",
      "50g cocoa powder",
      "1 tsp baking powder",
      "Pinch of salt"
    ],
    instructions: [
      "Preheat oven to 180°C and grease cake tin",
      "Melt chocolate and butter together",
      "Beat in sugar and eggs one at a time",
      "Fold in flour, cocoa, baking powder and salt",
      "Pour into tin and bake for 45-50 minutes",
      "Cool completely before frosting"
    ]
  }
];