
function makeImage(emoji, title, color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
      <rect width="400" height="300" rx="20" fill="${color}"/>
      <text x="200" y="145" text-anchor="middle" font-size="105">${emoji}</text>
      <text x="200" y="235" text-anchor="middle" font-size="23" font-family="Arial" fill="#222">${title}</text>
    </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const products = [
  // Electronics
  {name:"Smart Watch",price:1500,category:"Electronics",emoji:"⌚",color:"#e0f2e9"},
  {name:"Headphone",price:1200,category:"Electronics",emoji:"🎧",color:"#e5e7ff"},
  {name:"Bluetooth Speaker",price:1800,category:"Electronics",emoji:"🔊",color:"#e0f0ff"},

  // Fashion
  {name:"Men T-Shirt",price:650,category:"Fashion",emoji:"👕",color:"#ffe8d6"},
  {name:"Ladies Handbag",price:1200,category:"Fashion",emoji:"👜",color:"#fce7f3"},
  {name:"Sports Shoes",price:1800,category:"Fashion",emoji:"👟",color:"#e5e7eb"},

  // Grocery
  {name:"Rice 5 KG",price:450,category:"Grocery",emoji:"🍚",color:"#fef3c7"},
  {name:"Cooking Oil",price:180,category:"Grocery",emoji:"🫗",color:"#dcfce7"},
  {name:"Fresh Fruits",price:300,category:"Grocery",emoji:"🍎",color:"#fee2e2"},

  // Beauty
  {name:"Face Cream",price:450,category:"Beauty",emoji:"🧴",color:"#fce7f3"},
  {name:"Perfume",price:950,category:"Beauty",emoji:"🌸",color:"#f3e8ff"},
  {name:"Skin Care Set",price:1200,category:"Beauty",emoji:"🧼",color:"#dbeafe"},

  // Home & Kitchen
  {name:"Rice Cooker",price:2500,category:"Home & Kitchen",emoji:"🍲",color:"#e0f2fe"},
  {name:"Electric Kettle",price:1100,category:"Home & Kitchen",emoji:"🫖",color:"#fef3c7"},
  {name:"Table Lamp",price:850,category:"Home & Kitchen",emoji:"💡",color:"#fef9c3"},

  // Baby Products
  {name:"Baby Dress",price:600,category:"Baby Products",emoji:"🍼",color:"#fce7f3"},
  {name:"Baby Toy",price:350,category:"Baby Products",emoji:"🧸",color:"#ffedd5"},
  {name:"Baby Stroller",price:4500,category:"Baby Products",emoji:"👶",color:"#dbeafe"},

  // Sports
  {name:"Football",price:700,category:"Sports",emoji:"⚽",color:"#dcfce7"},
  {name:"Cricket Bat",price:1500,category:"Sports",emoji:"🏏",color:"#fef3c7"},
  {name:"Gym Dumbbell",price:900,category:"Sports",emoji:"🏋️",color:"#e5e7eb"},

  // Automotive
  {name:"Car Seat Cover",price:1800,category:"Automotive",emoji:"🚗",color:"#dbeafe"},
  {name:"Car Charger",price:500,category:"Automotive",emoji:"🔌",color:"#e0f2fe"},
  {name:"Car Cleaning Kit",price:750,category:"Automotive",emoji:"🧽",color:"#dcfce7"},

  // Books
  {name:"English Grammar Book",price:350,category:"Books",emoji:"📘",color:"#dbeafe"},
  {name:"Story Book",price:250,category:"Books",emoji:"📖",color:"#fef3c7"},
  {name:"Computer Learning",price:500,category:"Books",emoji:"📚",color:"#f3e8ff"},

  // Toys
  {name:"Remote Control Car",price:1200,category:"Toys",emoji:"🏎️",color:"#fee2e2"},
  {name:"Building Blocks",price:650,category:"Toys",emoji:"🧱",color:"#ffedd5"},
  {name:"Teddy Bear",price:800,category:"Toys",emoji:"🧸",color:"#fce7f3"}
].map(product => ({
  ...product,
  image: makeImage(product.emoji, product.name, product.color)
}));

let cart = [];

function showProducts(list = products) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = list.map(product => `
    <div class="product">
      <img src="${product.image}" alt="${product.name}"
        style="width:100%;height:150px;object-fit:contain;margin-bottom:12px;">
      <h3>${product.name}</h3>
      <p>৳ ${product.price}</p>
      <small>${product.category}</small>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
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
    total.textContent = cart.reduce((sum, item) => sum + item.price, 0);
  }
}

function searchProducts() {
  const input = document.getElementById("search");
  if (!input) return;

  const keyword = input.value.toLowerCase();
  showProducts(products.filter(product =>
    product.name.toLowerCase().includes(keyword) ||
    product.category.toLowerCase().includes(keyword)
  ));
}

document.addEventListener("DOMContentLoaded", function() {
  showProducts();
  updateCart();
});
