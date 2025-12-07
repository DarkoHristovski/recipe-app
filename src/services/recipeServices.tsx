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