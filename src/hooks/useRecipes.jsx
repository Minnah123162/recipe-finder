import { useState, useEffect } from "react"

export function useRecipes(query, category){
    const[recipes, setRecipes] = useState([])
    const[loading, setLoading] = useState(false)
    const[error, setError] = useState(null)

    useEffect(()=>{
        const fetchRecipes = async () =>{
            setLoading(true)
            setError(null)
            try{
                const url = query
                    ?`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
                    :`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`

                const res = await fetch(url)
                const data = await res.json()
                setRecipes(data.meals || [])
            }catch(err){
                setError("Something went wrong. Please try again.")
            }finally{
                setLoading(false)
            }
        }
        fetchRecipes()

    }, [query, category])

    return {recipes, loading, error}
}