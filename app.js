
const products = [
  {
    name: "Smart Watch",
    price: 1500,
    image: "https://placehold.co/400x300/png?text=Smart+Watch"
  },
  {
    name: "Headphone",
    price: 1200,
    image: "https://placehold.co/400x300/png?text=Headphone"
  },
  {
    name: "Mobile Cover",
    price: 300,
    image: "https://placehold.co/400x300/png?text=Mobile+Cover"
  },
  {
    name: "Bluetooth Speaker",
    price: 1800,
    image: "https://placehold.co/400x300/png?text=Bluetooth+Speaker"
  },
  {
    name: "Power Bank",
    price: 1000,
    image: "https://placehold.co/400x300/png?text=Power+Bank"
  },
  {
    name: "Wireless Mouse",
    price: 500,
    image: "https://placehold.co/400x300/png?text=Wireless+Mouse"
  },
  {
    name: "Keyboard",
    price: 800,
    image: "https://placehold.co/400x300/png?text=Keyboard"
  },
  {
    name: "Mobile Charger",
    price: 400,
    image: "https://placehold.co/400x300/png?text=Mobile+Charger"
  }
];

let cart = [];

function showProducts(list = products) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = list.map((product, index) => `
    <div class="product">
      <img
        src="${product.image}"
        alt="${product.name}"
        onerror="this.style.display='none'"
        style="width:100%;height:150px;object-fit:contain;margin-bottom:12px;"
      >
      <h3>${product.name}</h3>
      <p>৳ ${product.price}</p>
      <button onclick="addToCart(${index})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

function addToCart(index) {
  const product = products[index];
  if (!product) return;

  cart.push(product);
  updateCart();
  alert(product.name + " added to cart!");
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
