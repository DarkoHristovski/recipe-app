import { useState, useEffect, type JSX } from "react";
import { useParams } from "react-router-dom";
import { getRecipesByTag } from "./../../services/recipeServices";
import style from "./RecypeByTagItem.module.css";


type Recipe={
  id: number;
  name: string;
  image: string;
  cuisine: string;
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  servings: number;
  difficulty: string;
  caloriesPerServing: number;
}

const RecypeByTagItem = (): JSX.Element => {
  const { tag } = useParams<{tag:string}>();

  const [recipeTag, setRecypeByTag] = useState<Recipe[]>([]);
const cuisine = recipeTag[0]?.cuisine;
const numberOfRecipe = recipeTag?.length;

  useEffect(() => {
    if(!tag) return;
    getRecipesByTag(tag).then((res) => setRecypeByTag(res.recipes));
  }, [tag]);



  return (
    <>
    <section className="recipes-by-tag"> 
      <h1>Recipes by a Tag</h1>
      <p>{cuisine} ({numberOfRecipe})</p>
      <div className={style.recipes_content}>
      {recipeTag.map((x) => {
        return (
          <div className={style.card} key={x.id}>
            <div className="card-img">
              <img src={x.image} alt="" />
            </div>
            <div className={style.card_text}>
              <h2>{x.name}</h2>
              <div className={style.card_details}>
        <div className="ingredients">
            <h3>Ingredients</h3>
            <ul>
          {x.ingredients.map((ingredient)=>{
            return(
                <li key={ingredient}>{ingredient}</li>
            )
          })} 
          </ul>
        </div>
          <div className="Instructions">
            <h3>Instruction</h3>
            <ul>
            {x.instructions.map((instruction)=>{
               return  <li key={instruction}>{instruction}</li>
            })}
            </ul>
          </div>
            </div>
            <div className={style.card_details}>
                <p>{x.prepTimeMinutes}</p>
                <p>{x.servings}</p>
                <p>{x.difficulty}</p>
                <p>{x.caloriesPerServing}</p>
            </div>
          </div>
          </div>
         
        );
      })}
      </div>
</section>
    </>
  );
};

export default RecypeByTagItem;
