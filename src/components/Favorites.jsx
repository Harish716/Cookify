import { useState, useEffect } from "react";
import RecipeCard from "./RecipeCard";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold text-green-700 mb-4">❤️ Your Favorites</h1>
      <Link to="/" className="inline-block mb-4 text-green-600 hover:underline">
        ← Back to Search
      </Link>
      {favorites.length === 0 && <p>No favorites yet.</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
        {favorites.map((r) => (
          <RecipeCard
            key={r.idMeal}
            recipe={r}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        ))}
      </div>
    </div>
  );
}
