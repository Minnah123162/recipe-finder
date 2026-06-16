import { useEffect, useState } from "react"
export default function RecipeDetail({id, onClose}){
    const[meal, setMeal] = useState(null)

    useEffect(() => {
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then((r) => r.json())
        .then((data) => setMeal(data.meals[0]))
    }, [id])

    if (!meal) return null

    const ingredients = Array.from({length: 20}, (_, i) => ({
        ingredient: meal[`strIngredient${i+1}`],
        measure: meal[`strMeasure${i + 1}`],
    })).filter((x) => x.ingredient)

    return(
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6">
                <button onClick={onClose} className="text-sm text-gray-400 mb-4 hover:text-black">← Back</button>
                <img src={meal.strMealThumb} className="rounded-xl w-full mb-4" />
                <h2 className="text-xl font-bold mb-2">{meal.strMeal}</h2>
                <p className="text-sm text-gray-500 mb-4">{meal.strCategory} · {meal.strArea}</p>
                <h3 className="font-semibold mb-2">Ingredients</h3>
                <ul className="text-sm mb-4 space-y-1">
                    {ingredients.map((x, i) => (
                        <li key={i}>{x.measure} {x.ingredient}</li>
                    ))}
                </ul>
                <h3 className="font-semibold mb-2">Instructions</h3>
                <p className="text-sm text-gray-700 whitespace-pre-line">{meal.strInstructions}</p>
            </div>
        </div>
    )
}