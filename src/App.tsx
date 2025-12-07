import { useState,useEffect } from 'react';
import { getAllRecepesByTag } from './services/recipeServices';
import RecipeByTagList from './components/RecypeByTag/RecipeByTagList';


function App() {
  const [recypeByTag, setRecypeByTag] = useState<string[]>([]);

  useEffect(() => {
  getAllRecepesByTag()
  .then(res=>setRecypeByTag(res));
  }, []);

  return (
    <>
   <RecipeByTagList tagRecipe={recypeByTag}/>

    </>
  )
}

export default App
