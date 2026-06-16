import { useState } from 'react'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import RecipeGrid from './components/RecipeGrid'
import RecipeDetail from './components/RecipeDetail'
import { use } from 'react'

function App() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("Chicken")
  const [selectedRecipe, setSelectedRecipe] = useState(null)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className='text-3xl font-bold text-center mb-6'>Recipe Finder</h1>
      <SearchBar onSearch={setQuery} />
      {!query && <CategoryFilter selected = {category} onselect={setCategory}/>}
      <RecipeGrid 
        query={query}
        category={category} 
        onSelect={setSelectedRecipe}
      />
      {selectedRecipe && (
        <RecipeDetail
          id={selectedRecipe}
          onClose={() => setSelectedRecipe(null)} 
        />
      )}
    </div>
  )
}

export default App
