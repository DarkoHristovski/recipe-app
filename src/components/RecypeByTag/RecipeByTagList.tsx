type RecipeByTagListProps={
tagRecipe:string[];
}



const RecipeByTagList = ({tagRecipe}:RecipeByTagListProps) =>{

    return<>

    <section>
    {tagRecipe.map((x,i)=><p key={i}>{x}</p>)}
    </section>

    </>
}

export default RecipeByTagList;