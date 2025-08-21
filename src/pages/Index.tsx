import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RecipeCard } from "@/components/RecipeCard";
import { sampleRecipes } from "@/data/sampleRecipes";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [recipes] = useState(sampleRecipes);

  const filteredRecipes = recipes.filter(recipe =>
    recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddRecipe = () => {
    // TODO: Implement add recipe modal
    console.log("Add recipe clicked");
  };

  const handleRecipeClick = (recipeId: string) => {
    // TODO: Navigate to recipe detail
    console.log("Recipe clicked:", recipeId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onAddRecipe={handleAddRecipe}
      />
      
      <Hero />
      
      <main className="container mx-auto px-4 pb-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {searchQuery ? `Search Results (${filteredRecipes.length})` : 'All Recipes'}
          </h2>
          <p className="text-muted-foreground">
            {searchQuery ? `Showing results for "${searchQuery}"` : 'Discover delicious recipes to try'}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={() => handleRecipeClick(recipe.id)}
            />
          ))}
        </div>
        
        {filteredRecipes.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No recipes found for "{searchQuery}"
            </p>
            <p className="text-muted-foreground">
              Try searching for something else or add a new recipe!
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
