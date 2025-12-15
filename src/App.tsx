import { useState,useEffect } from 'react';
import { getAllRecepesByTag, getAllRecipes } from './services/recipeServices';
import Home from './components/Home/Home';
import { Routes, Route } from 'react-router-dom';
import RecypeByTagItem from './components/RecypeByTag/RecypeByTagItem';
import RecypeByMealType from './components/MealType/RecypeByMealType'





function App() {
  const [recypeByTag, setRecypeByTag] = useState<string[]>([]);
  const [allRecype, setAllRecype] = useState<string[]>([])

  useEffect(() => {
  getAllRecepesByTag()
  .then(res=>setRecypeByTag(res));

  getAllRecipes()
  .then(res=>setAllRecype(res.recipes));

  }, []);
 
  

  // Flatten all mealType arrays into a single array
const allMealTypes = allRecype.flatMap(x => x.mealType);


// Remove duplicates
const mealTypes = [...new Set(allMealTypes)];


  return (
    <>

    <Routes>
    <Route path="/" element={<Home mealTypes={mealTypes} tagRecipe={recypeByTag}/>} />
    <Route path="/recipes/tag/:tag" element={<RecypeByTagItem/>} />
    <Route path="/recipes/meal-type/:type" element={<RecypeByMealType/>} />
   </Routes>

    </>
  )
}

export default App
