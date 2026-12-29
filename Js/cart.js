let myCart=localStorage.getItem("myCart");
let cartArr= myCart? JSON.parse(myCart): [];

export function addToCart(product){
    const selectedProduct=cartArr.find((element)=>{
        return element.id===product.id;
    });
        if(!selectedProduct){
            let cartObj=
            {
                id:product.id,
                title:product.title,
                price:product.price,
                quantity:1
            }
            cartArr.push(cartObj);
        }
        else{
            selectedProduct.quantity++;
        }
        localStorage.setItem("myCart",JSON.stringify(cartArr));
        renderCart();
        return cartArr;
    }
function decreaseProductQuantity(productObject){
    if(productObject.quantity===1){
        cartArr=cartArr.filter((product)=>{
            return product.id!==productObject.id;
        });
    }
    else{
        productObject.quantity--;
    }
    localStorage.setItem("myCart",JSON.stringify(cartArr));
    renderCart();
}

function increaseProductQuantity(productObject){
    productObject.quantity++;
    localStorage.setItem("myCart", JSON.stringify(cartArr));
    renderCart();

}

function renderCart(){
    let cartItems=document.querySelector("#cart-items");
    cartItems.replaceChildren();

    cartArr.forEach((product)=>{
        let cartProduct=document.createElement("div");
        const {title, quantity, price}=product;
        const name=document.createElement("h3")
        name.textContent=title;
        const amount=document.createElement("p");
        amount.textContent=`Price: ${price}`;
        const qty=document.createElement("p");
        qty.textContent=`Quantity: ${quantity}`;
        const subTotal=document.createElement("p");
        subTotal.textContent=`Subtotal: ${(price*quantity).toFixed(2)}`; 

        const minusBtn=document.createElement("button");
        minusBtn.textContent="-";

        minusBtn.addEventListener("click",()=>{
            decreaseProductQuantity(product);
        });
        const plusBtn=document.createElement("button");
        plusBtn.textContent="+";
        plusBtn.addEventListener("click",()=>{
            increaseProductQuantity(product);
        });
        
        cartProduct.append(name,amount,qty,subTotal,minusBtn,plusBtn);
        cartItems.appendChild(cartProduct);
});

let itemCount=document.querySelector("#total-items");
let totalAmount=document.querySelector("#total-price");

let totalItems=cartArr.reduce((sum, item)=>{
    return sum+item.quantity;
},0);
let totalPrice=cartArr.reduce((sum,item)=>{
    return sum+(item.price*item.quantity);
},0);
itemCount.textContent=`Total items: ${totalItems}`;
totalAmount.textContent=`Total price: ${totalPrice.toFixed(2)}`;
}
const clearCartBtn=document.querySelector("#clear-cart");
clearCartBtn.addEventListener("click",()=>{
    cartArr=[];
    localStorage.removeItem("myCart");
    renderCart();
});
renderCart();