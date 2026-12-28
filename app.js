
const products = [
  {
    name: "Smart Watch",
    price: 1500,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    name: "Headphone",
    price: 1200,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    name: "Mobile Cover",
    price: 300,
    image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=500"
  },
  {
    name: "Bluetooth Speaker",
    price: 1800,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  },
  {
    name: "Power Bank",
    price: 1000,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500"
  },
  {
    name: "Wireless Mouse",
    price: 500,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
  },
  {
    name: "Keyboard",
    price: 800,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },
  {
    name: "Mobile Charger",
    price: 400,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500"
  }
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
        style="width:100%; height:150px; object-fit:contain; margin-bottom:12px;"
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
