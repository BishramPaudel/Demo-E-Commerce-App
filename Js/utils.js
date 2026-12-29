export function formatPrice(price){
    return price.toFixed(2);
}
export function sortProducts(products, sortingOption){
    const newArr= [...products];
    if(sortingOption==="price-ascending"){
        newArr.sort((a,b)=>{
            return a.price-b.price;
        });
        return newArr;
    }
    else if(sortingOption==="price-descending"){
        newArr.sort((a,b)=>{
            return b.price-a.price;
        });
        return newArr;
    }
    else if(sortingOption==="rating-descending"){
        newArr.sort((a,b)=>{
            return b.rating-a.rating;
        });
        return newArr;
    }
    else if(sortingOption==="rating-ascending"){
        newArr.sort((a,b)=>{
            return a.rating-b.rating;
        });
        return newArr;
    }
    else if(sortingOption==="price-descending"){
        newArr.sort((a,b)=>{
            return b.price-a.price;
        });
        return newArr;
    }
    else{
        return products;
    }
}