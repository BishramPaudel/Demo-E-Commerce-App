import { fetchProducts } from "./api.js";
import { addToCart } from "./cart.js";
import { renderProducts } from "./ui.js";
import { formatPrice, sortProducts } from "./utils.js";

const container = document.querySelector("#container");

document.querySelector("#container").innerHTML = "Loading...";
const loaded = await fetchProducts();

let inputBox = document.querySelector("#product-search");
let categorySelect = document.querySelector("#cat-sel");
let sortDropdown = document.querySelector("#sort");

if (loaded) {
  renderProducts(applyFilters());
} else {
  container.innerHTML = "Could not load products";
}

sortDropdown.addEventListener("change", () => {
  renderProducts(applyFilters());
});

categorySelect.addEventListener("change", () => {
  renderProducts(applyFilters());
});
inputBox.addEventListener("input", () => {
  renderProducts(applyFilters());
});

function applyFilters() {
  const filteredResult = loaded.filter((product) => {
    if (!categorySelect.value) {
      return product.title.toLowerCase().includes(inputBox.value.toLowerCase());
    } else {
      return (
        product.title.toLowerCase().includes(inputBox.value.toLowerCase()) &&
        product.category === categorySelect.value
      );
    }
  });
  const sortedResult = sortProducts(filteredResult, sortDropdown.value);
  return sortedResult;
}

const cartToggle = document.querySelector("#cart-toggle");
const ordersToggle = document.querySelector("#orders-toggle");

const cartDrawer = document.querySelector("#cart-section");
const ordersDrawer = document.querySelector("#pending-orders-section");

const backdrop = document.querySelector("#drawer-backdrop");

const closeCart = document.querySelector("#close-cart");
const closeOrders = document.querySelector("#close-orders");

function closeDrawers() {
    cartDrawer.classList.remove("open");
    ordersDrawer.classList.remove("open");
    backdrop.classList.remove("show");
}

function openDrawer(drawer) {
    closeDrawers();
    drawer.classList.add("open");
    backdrop.classList.add("show");
}

cartToggle.addEventListener("click",()=>{
closeDrawers();
openDrawer(cartDrawer);
});
ordersToggle.addEventListener("click",()=>{
  closeDrawers();
  openDrawer(ordersDrawer);
});
closeCart.addEventListener("click", closeDrawers);
closeOrders.addEventListener("click",closeDrawers);
backdrop.addEventListener("click",closeDrawers);


