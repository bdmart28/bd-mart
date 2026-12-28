
const products = [
  {
    name: "Smart Watch",
    price: 1500
  },
  {
    name: "Headphone",
    price: 1200
  },
  {
    name: "Mobile Cover",
    price: 300
  },
  {
    name: "Bluetooth Speaker",
    price: 1800
  }
];

function showProducts() {
  const container = document.getElementById("products");

  if (!container) return;

  container.innerHTML = products.map((product, index) => `
    <div class="product">
      <h3>${product.name}</h3>
      <p>৳ ${product.price}</p>
      <button onclick="addToCart(${index})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

let cart = [];

function addToCart(index) {
  cart.push(products[index]);
  alert(products[index].name + " added to cart!");
}

document.addEventListener("DOMContentLoaded", showProducts);
