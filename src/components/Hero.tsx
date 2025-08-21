import heroImage from "@/assets/hero-cooking.jpg";

export function Hero() {
  return (
    <section className="relative h-96 overflow-hidden rounded-lg mx-4 mb-8">
      <img
        src={heroImage}
        alt="Beautiful kitchen scene with fresh ingredients"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-recipe-brown/80 via-recipe-brown/50 to-transparent">
        <div className="container mx-auto px-6 h-full flex items-center">
          <div className="max-w-lg text-white">
            <h2 className="text-4xl font-bold mb-4">
              Organize Your Favorite Recipes
            </h2>
            <p className="text-lg text-white/90">
              Keep all your delicious recipes in one place. Search, organize, and discover new culinary adventures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}