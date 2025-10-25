import { Link } from "react-router-dom";

export default function RecipeCard({ recipe, favorites, setFavorites }) {
  const isFavorite = favorites.some(fav => fav.idMeal === recipe.idMeal);

  const toggleFavorite = () => {
    let updatedFavorites;
    if (isFavorite) {
      updatedFavorites = favorites.filter(fav => fav.idMeal !== recipe.idMeal);
    } else {
      updatedFavorites = [...favorites, recipe];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  return (
<div className="neon-card rounded-xl overflow-hidden flex flex-col items-center">
<img
  src={recipe.strMealThumb}
  alt={recipe.strMeal}
  className="w-10rem h-8rem object-cover rounded-xl mx-auto"
/>


  <div className="p-4 w-full text-center">
    <h2 className="text-lg font-bold neon-text mb-2">{recipe.strMeal}</h2>
    <div className="flex flex-col items-center gap-2 mt-2">
      <Link
        to={`/recipe/${recipe.idMeal}`}
        className="text-cyan-400 hover:underline neon-text"
      >
        View Details
      </Link>
      <button
        onClick={toggleFavorite}
        className="neon-button font-semibold"
      >
        {isFavorite ? "Remove ❤️" : "Favorite ⭐"}
      </button>
    </div>
  </div>
</div>

  );
}
