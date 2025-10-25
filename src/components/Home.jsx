import { useState, useEffect, useContext } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(storedFavorites);
  }, []);

  const searchRecipes = async (query) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      setRecipes(res.data.meals || []);
    } catch (err) {
      console.error(err);
      setRecipes([]);
    }
    setLoading(false);
  };

  return (
   <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-black">
  <div className="text-center w-full max-w-6xl">
    <h1 className="text-5xl font-bold neon-text mb-4">🍲 Recipe Finder</h1>
    <Link
      to="/favorites"
      className="neon-button inline-block mb-6"
    >
      View Favorites ({favorites.length})
    </Link>
    <SearchBar onSearch={searchRecipes} />
  </div>

  {loading && <p className="text-cyan-400 mt-6 neon-text">Loading...</p>}
  {!loading && recipes.length === 0 && <p className="text-cyan-400 mt-6 neon-text">No recipes found.</p>}

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6 justify-items-center w-full">
    {recipes.map((r) => (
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
