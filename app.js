
function makeImage(emoji, title, color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
      <rect width="400" height="300" rx="20" fill="${color}"/>
      <text x="200" y="145" text-anchor="middle"
        font-size="105">${emoji}</text>
      <text x="200" y="235" text-anchor="middle"
        font-size="25" font-family="Arial" fill="#222">${title}</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const products = [
  { name: "Smart Watch", price: 1500, image: makeImage("⌚", "Smart Watch", "#e0f2e9") },
  { name: "Headphone", price: 1200, image: makeImage("🎧", "Headphone", "#e5e7ff") },
  { name: "Mobile Cover", price: 300, image: makeImage("📱", "Mobile Cover", "#ffe8d6") },
  { name: "Bluetooth Speaker", price: 1800, image: makeImage("🔊", "Bluetooth Speaker", "#e0f0ff") },
  { name: "Power Bank", price: 1000, image: makeImage("🔋", "Power Bank", "#fce7f3") },
  { name: "Wireless Mouse", price: 500, image: makeImage("🖱️", "Wireless Mouse", "#e5e7eb") },
  { name: "Keyboard", price: 800, image: makeImage("⌨️", "Keyboard", "#fef3c7") },
  { name: "Mobile Charger", price: 400, image: makeImage("🔌", "Mobile Charger", "#dbeafe") }
];

let cart = [];

function showProducts(list = products) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = list.map(product => `
    <div class="product">
      <img
        src="${product.image}"
        alt="${product.name}"
        style="width:100%;height:150px;object-fit:contain;margin-bottom:12px;"
      >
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
