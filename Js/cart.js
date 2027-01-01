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
    };
    cartArr.push(cartObj);
  } else {
    selectedProduct.quantity++;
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
  if (cartArr.length === 0) {
    cartItems.innerHTML = `<h1>No items in the cart</h1>`;
  }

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

    name.classList.add("product-name");
    amount.classList.add("product-price");
    qty.classList.add("product-quantity");
    subTotal.classList.add("product-subtotal");

    const quantityControls = document.createElement("div");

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

    minusBtn.classList.add("quantity-btn");
    plusBtn.classList.add("quantity-btn");

    quantityControls.append(qty, minusBtn, plusBtn);
    quantityControls.classList.add("quantity-controls");

    cartProduct.classList.add("cart-product");

    cartProduct.append(name, amount, quantityControls, subTotal);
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
  let today = new Date().toLocaleDateString("en-CA");

  let savedOrders = localStorage.getItem("pendingOrders");
  let pendingOrders = savedOrders ? JSON.parse(savedOrders) : [];

  const orderItems = cartArr.map((item) => ({ ...item }));
  const totalAmount = cartArr.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  let pendingOrdersObject = {
    orderId: `ORD-${Date.now()}`,
    date: today,
    status: "Pending",
    items: orderItems,
    totalBill: totalAmount,
  };

  pendingOrders.push(pendingOrdersObject);

  localStorage.setItem("pendingOrders", JSON.stringify(pendingOrders));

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

const pendingOrdersBtn = document.querySelector("#orders-toggle");

pendingOrdersBtn.addEventListener("click", () => {
  const pendingItems = document.querySelector("#pending-items");

  pendingItems.replaceChildren();

  let savedOrders = localStorage.getItem("pendingOrders");
  const temp = savedOrders ? JSON.parse(savedOrders) : [];

  if (temp.length === 0) {
    pendingItems.innerHTML = `<h1>No Pending Orders</h1>`;
  } else {
    temp.forEach((order) => {
      const orderContainer = document.createElement("div");
      orderContainer.classList.add("order-card");

      const orderId = document.createElement("h3");
      orderId.textContent = `Order ID: ${order.orderId}`;

      const date = document.createElement("h4");
      date.textContent = `Date: ${order.date}`;

      const status = document.createElement("h4");
      status.textContent = `Status: ${order.status}`;

      orderContainer.append(orderId, date, status);

      //Table part
      const table = document.createElement("table");
      const thead = document.createElement("thead");
      const tbody = document.createElement("tbody");

      const headerRow = document.createElement("tr");
      const headers = ["Product", "Quantity", "Subtotal"];

      headers.forEach((title) => {
        const th = document.createElement("th");
        th.textContent = title;
        headerRow.appendChild(th);
      });

      thead.appendChild(headerRow);

      function addItemRow(product, quantity, subtotal) {
        const row = document.createElement("tr");

        const values = [product, quantity, subtotal];
        values.forEach((val) => {
          const td = document.createElement("td");
          td.textContent = val;
          row.appendChild(td);
        });

        tbody.appendChild(row);
      }

      order.items.forEach((item) => {
        addItemRow(item.title, item.quantity, item.price * item.quantity);
      });
      table.append(thead, tbody);
      orderContainer.appendChild(table);

      const pendingPrice = document.createElement("h4");
      pendingPrice.textContent = `Total: ${order.totalBill.toFixed(2)}`;

      orderContainer.appendChild(pendingPrice);
      pendingItems.appendChild(orderContainer);
    });
  }
});
renderCart();
