const CATEGORIES = ["Chicken", "Beef", "Vegetarian", "Seafood", "Dessert", "Pasta"]
export default function CategoryFilter({selected, onSelect}){
    return(
        <div className="flex gap-2 flex-wrap justify-center mt-4">
            {CATEGORIES.map((c) =>(
                <button
                    key={c}
                    onClick={() => onSelect(c)}
                    className={`px-3 py-1 rounded-full text-sm border transition ${
                        selected === c
                            ? "bg-orange-400 text-white border-orange-400"
                            : "bg-white text-gray-600"
                    }`}
                >
                    
                    {c}
                </button>
            ))}
        </div>
    )
}