const url:string = "https://dummyjson.com/recipes";


export const  getAllRecipes = async()=>{
 try{
const response = await fetch(url);
const data = response.json();
return data;
 }catch(error){
console.log(error);
return null;
 }
}


export const getAllRecepesByTag = async()=>{
    try{
const response = await fetch(`${url}/tags`);
const data = response.json();
return data;
    }catch(error){

        console.log(error);
        return null;
    }

}

export const getRecipesByTag = async(tag:string) =>{
try{
const response = await fetch(`${url}/tag/${tag}`)
console.log('fff', `${url}/tag/${tag}`)
const res = response.json()
return res;
}catch(error){
console.log(error);
return [];
}

}

export const getRecipesByMealTag= async(meal:string)=>{

try{
const response = await fetch(`${url}/meal-type/${meal}`)
const result = await response.json()
return result;
}catch(error){
    console.log(error);
    return[];
}

}