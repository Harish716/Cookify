import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const res = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        setRecipe(res.data.meals[0]);
      } catch (err) {
        console.error(err);
      }
    }
    fetchRecipe();
  }, [id]);

  if (!recipe) return <p className="text-cyan-400 neon-text mt-6">Loading...</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) ingredients.push(`${ingredient} - ${measure}`);
  }

  return (
    <div className="p-6 max-w-3xl mx-auto neon-card rounded-2xl mt-6">
      <h1 className="text-3xl font-bold neon-text mb-4">{recipe.strMeal}</h1>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} className="rounded-xl mb-4 w-full object-cover" />
      <h2 className="text-xl font-semibold neon-text">Category: {recipe.strCategory}</h2>
      <h2 className="text-xl font-semibold neon-text mt-4">Ingredients:</h2>
      <ul className="list-disc pl-6 text-cyan-200">
        {ingredients.map((ing, index) => (
          <li key={index}>{ing}</li>
        ))}
      </ul>
      <h2 className="text-xl font-semibold neon-text mt-4">Instructions:</h2>
      <p className="text-cyan-200">{recipe.strInstructions}</p>
      <Link
        to="/"
        className="neon-button mt-4 inline-block"
      >
        ← Back to Search
      </Link>
    </div>
  );
}
