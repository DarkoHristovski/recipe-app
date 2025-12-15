import RecipeByTagList from "../RecypeByTag/RecipeByTagList";
import MealType from "../MealType/MealType";

type RecipeByTagListProps={
    tagRecipe:string[];
    }


type MealTypeProps = {
    mealTypes: string[];
}

type HomeProps = RecipeByTagListProps & MealTypeProps

const Home = ({tagRecipe, mealTypes}:HomeProps) =>{



return(
    <>
    <MealType mealTypes={mealTypes} />
    <RecipeByTagList tagRecipe={tagRecipe}/>
    </>
)



}



export default Home;