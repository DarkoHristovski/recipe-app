import { Link } from "react-router-dom";

type MealTypeProps={
    mealTypes:string[];
}



const MealType = ({mealTypes}:MealTypeProps) =>{

console.log(mealTypes);
    return(
    <>
        {mealTypes.map(type=><Link key={type} to={`/recipes/meal-type/${type.toLowerCase()}`}>{type}</Link>)}
    </>
    )
}


export default MealType;