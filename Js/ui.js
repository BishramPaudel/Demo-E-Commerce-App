import { formatPrice } from "./utils.js";
import { addToCart } from "./cart.js";

export function renderProducts(products) {
  const container = document.querySelector("#container");
  container.replaceChildren();

  products.forEach((product) => {
    const { title, price, category, thumbnail, rating } = product;
    let box = document.createElement("div");
    box.classList.add("product-card");
    let pic = document.createElement("img");
    pic.src = thumbnail;
    pic.alt = title;
    box.appendChild(pic);
    let name = document.createElement("h2");
    let sector = document.createElement("h3");
    let productPrice = document.createElement("h3");
    let rate = document.createElement("p");
    let addCartBtn = document.createElement("button");
    addCartBtn.textContent = "Add to Cart";

    name.textContent = title;
    sector.textContent = category.toUpperCase();
    productPrice.innerHTML = formatPrice(price);
    rate.textContent = rating;

    box.appendChild(name);
    box.appendChild(sector);
    box.appendChild(productPrice);
    box.appendChild(rate);
    box.appendChild(addCartBtn);
    container.appendChild(box);

    addCartBtn.addEventListener("click", () => {
      addToCart(product);
    });
  });
}
