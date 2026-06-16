import { useRecipes } from "../hooks/useRecipes";
import RecipeCard from "./RecipeCard"
export default function RecipeGrid({ query, category, onSelect}){
    const {recipes, loading, error} = useRecipes(query, category)

    if(loading) return <p className="text-center mt-10">Loading...</p>
    if(error) return <p className="text-center text-red-500 mt-10">{error}</p>
    if(!recipes) return <p className="text-center mt-10">No recipes found.</p>

    return(
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {recipes.map((r) => (
                <RecipeCard
                    key={r.idMeal}
                    recipe={r}
                    onClick={() => onSelect(r.idMeal)}
                />
            ))}
        </div>
    )
}