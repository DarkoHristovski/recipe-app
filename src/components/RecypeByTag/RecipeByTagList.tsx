import {Link} from "react-router-dom";


type RecipeByTagListProps={
tagRecipe:string[];
}



const RecipeByTagList = ({tagRecipe}:RecipeByTagListProps) =>{
    
    return<>

    <section>
    {tagRecipe.map((x,i)=><Link to={`/recipes/tag/${x}`} key={i}>{x}</Link>)}
    </section>

    </>
}

export default RecipeByTagList;