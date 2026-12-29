export async function fetchProducts(){
    try{
    const response=await fetch("https://dummyjson.com/products");
    if(response.ok){
    const data= await response.json();
        return data.products;
    }
    else
        throw new Error("Error: ");
    }
    catch(error){
        console.error("Error: ");
        return (null);
    } 
}
