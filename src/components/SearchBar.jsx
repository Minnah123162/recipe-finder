export default function SearchBar({onSearch}){
    return(
        <input 
            type="text" 
            placeholder="Search recipes..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full max-w-md mx-auto block border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
    )
}