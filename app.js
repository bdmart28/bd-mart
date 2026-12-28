
const products = [
  { name: "Smart Watch", price: 1500 },
  { name: "Headphone", price: 1200 },
  { name: "Mobile Cover", price: 300 },
  { name: "Bluetooth Speaker", price: 1800 },
  { name: "Power Bank", price: 1000 },
  { name: "Wireless Mouse", price: 500 },
  { name: "Keyboard", price: 800 },
  { name: "Mobile Charger", price: 400 }
];

let cart = [];

function showProducts(list = products) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = list.map((product, index) => `
    <div class="product">
      <h3>${product.name}</h3>
      <p>৳ ${product.price}</p>
      <button onclick="addToCart('${product.name}')">
        Add to Cart
      </button>
    </div>
  `).join("");
}

function addToCart(name) {
  const product = products.find(item => item.name === name);
  if (!product) return;

  cart.push(product);
  updateCart();
  alert(name + " added to cart!");
}

function updateCart() {
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");

  if (count) count.textContent = cart.length;

  if (total) {
    total.textContent = cart.reduce(
      (sum, item) => sum + item.price, 0
    );
  }
}

function searchProducts() {
  const input = document.getElementById("search");
  if (!input) return;

  const keyword = input.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(keyword)
  );

  showProducts(filtered);
}

document.addEventListener("DOMContentLoaded", function() {
  showProducts();
  updateCart();
});
