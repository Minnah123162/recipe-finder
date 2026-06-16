export default function RecipeCard({recipe, onClick}){
    return(
        <div
            onClick={onClick}
            className="cursor-pointer rounded-xl overflow-hidden shadow hover:shadow-md transition bg-white"
        >
            <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="w-full h-40 object-cover"  
            />
            <p className="p-3 font-medium text-sm">{recipe.strMeal}</p>
        </div>
    )
}