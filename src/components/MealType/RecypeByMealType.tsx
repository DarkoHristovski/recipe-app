import { useEffect, useState } from "react"
import { getRecipesByMealTag } from "../../services/recipeServices"
import { useParams } from "react-router-dom";




const RecypeByMealType = () =>{
const [recypeByMeal, setRecypeByMeal]= useState<string[]>([]);
const { type } = useParams<{ type: string }>();



useEffect(()=>{

if(!type) return;

getRecipesByMealTag(type)
.then(res=>setRecypeByMeal(res))
},[type])



console.log(recypeByMeal);
   return(<></>)
}


export default RecypeByMealType