import { fetchProducts } from "./api.js";
import { addToCart } from "./cart.js";
import { renderProducts } from "./ui.js";
import { formatPrice, sortProducts } from "./utils.js";

const container = document.querySelector("#container");

document.querySelector("#container").innerHTML = "Loading...";
const loaded = await fetchProducts();

let inputBox = document.querySelector("#productSearch");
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
        return product.title
          .toLowerCase()
          .includes(inputBox.value.toLowerCase());
      } else {
        return (
          product.title.toLowerCase().includes(inputBox.value.toLowerCase()) &&
          product.category === categorySelect.value
        );
      }
    });
    const sortedResult=sortProducts(filteredResult,sortDropdown.value);
    return sortedResult;
  }


    

