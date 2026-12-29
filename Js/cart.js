let myCart = localStorage.getItem("myCart");
let cartArr = myCart ? JSON.parse(myCart) : [];

export function addToCart(product) {
  const selectedProduct = cartArr.find((element) => {
    return element.id === product.id;
  });
  if (!selectedProduct) {
    let cartObj = {
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      subtotal: product.price
    };
    cartArr.push(cartObj);
  } else {
    selectedProduct.quantity++;
    selectedProduct.subtotal= selectedProduct.price * selectedProduct.quantity;
  }
  localStorage.setItem("myCart", JSON.stringify(cartArr));
  renderCart();
  return cartArr;
}
function decreaseProductQuantity(productObject) {
  if (productObject.quantity === 1) {
    cartArr = cartArr.filter((product) => {
      return product.id !== productObject.id;
    });
  } else {
    productObject.quantity--;
  }
  localStorage.setItem("myCart", JSON.stringify(cartArr));
  renderCart();
}

function increaseProductQuantity(productObject) {
  productObject.quantity++;
  localStorage.setItem("myCart", JSON.stringify(cartArr));
  renderCart();
}

function renderCart() {
  let cartItems = document.querySelector("#cart-items");
  cartItems.replaceChildren();

  cartArr.forEach((product) => {
    let cartProduct = document.createElement("div");
    const { title, quantity, price } = product;
    const name = document.createElement("h3");
    name.textContent = title;
    const amount = document.createElement("p");
    amount.textContent = `Price: ${price}`;
    const qty = document.createElement("p");
    qty.textContent = `Quantity: ${quantity}`;
    const subTotal = document.createElement("p");
    subTotal.textContent = `Subtotal: ${(price * quantity).toFixed(2)}`;

    const minusBtn = document.createElement("button");
    minusBtn.textContent = "-";

    minusBtn.addEventListener("click", () => {
      decreaseProductQuantity(product);
    });
    const plusBtn = document.createElement("button");
    plusBtn.textContent = "+";
    plusBtn.addEventListener("click", () => {
      increaseProductQuantity(product);
    });

    cartProduct.append(name, amount, qty, subTotal, minusBtn, plusBtn);
    cartItems.appendChild(cartProduct);
  });

  let itemCount = document.querySelector("#total-items");
  let totalAmount = document.querySelector("#total-price");

  let totalItems = cartArr.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);
  let totalPrice = cartArr.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
  itemCount.textContent = `Total items: ${totalItems}`;
  totalAmount.textContent = `Total price: ${totalPrice.toFixed(2)}`;
}
const checkoutBtn = document.querySelector("#checkout-btn");
checkoutBtn.addEventListener("click", () => {
  if (cartArr.length === 0) {
    alert("No items in the cart");
  } else {
    const checkoutModal = document.querySelector("#checkout-modal");
    const finalProducts = cartArr.map((product) => {
      const productDiv = document.createElement("div");

      const title = document.createElement("h4");
      title.textContent = product.title;

      const quantity = document.createElement("p");
      quantity.textContent = `Quantity: ${product.quantity}`;

      const subtotal = document.createElement("p");
      subtotal.textContent = `Subtotal: ${product.quantity * product.price}`;

      productDiv.append(title, quantity, subtotal);
      return productDiv;
    });
    const finalPrice = cartArr.reduce((sum, product) => {
      return sum + product.price * product.quantity;
    }, 0);

    const orderSummary = document.querySelector("#order-summary");
    orderSummary.replaceChildren();

    finalProducts.forEach((product) => {
      orderSummary.appendChild(product);
    });

    const finalAmount = document.createElement("h4");
    finalAmount.textContent = `Total Price: ${finalPrice.toFixed(2)}`;
    orderSummary.appendChild(finalAmount);

    checkoutModal.classList.add("show");
  }
});
const confirmCheckoutBtn = document.querySelector("#confirm-checkout");
confirmCheckoutBtn.addEventListener("click", () => {
  let temp=localStorage.getItem("myCart");
  temp=JSON.parse(temp);
  localStorage.setItem("pendingOrders", JSON.stringify(temp));

  cartArr = [];
  localStorage.removeItem("myCart");
  renderCart();
  const checkoutModal = document.querySelector("#checkout-modal");
  checkoutModal.classList.remove("show");
  alert("Order Placed Successfully");
});
const cancelCheckoutBtn = document.querySelector("#cancel-checkout");
cancelCheckoutBtn.addEventListener("click", () => {
  const checkoutModal = document.querySelector("#checkout-modal");
  checkoutModal.classList.remove("show");
});

const clearCartBtn = document.querySelector("#clear-cart");
clearCartBtn.addEventListener("click", () => {
  cartArr = [];
  localStorage.removeItem("myCart");
  renderCart();
});
const pendingOrdersBtn=document.querySelector("#orders-toggle");
pendingOrdersBtn.addEventListener("click",()=>{
    let pendingOrders=localStorage.getItem("pendingOrders");
    pendingOrders=JSON.parse(pendingOrders);
    console.log(pendingOrders);
    });
renderCart();
