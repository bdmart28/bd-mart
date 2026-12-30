const SUPABASE_URL = "https://nzmnzfvwzjfuvkvbjzgw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Fc5l3r8B8tIxRuZC3blD4Q_lMX0BJWS";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
const products = [
  {name:"Smart Watch",price:1500,category:"Electronics",image:"smart-watch.jpg"},
  {name:"Headphone",price:1200,category:"Electronics",image:"headphone.jpg"},
  {name:"Bluetooth Speaker",price:1800,category:"Electronics",image:"bluetooth-speaker.jpg"},
  {name:"Men T-Shirt",price:650,category:"Fashion",image:"men-t-shirt.jpg"},
  {name:"Ladies Handbag",price:1200,category:"Fashion",image:"ladies-handbag.jpg"},
  {name:"Sports Shoes",price:1800,category:"Fashion",image:"sports-shoes.jpg"},
  {name:"Rice 5 KG",price:450,category:"Grocery",image:"rice-5kg.jpg"},
  {name:"Cooking Oil",price:180,category:"Grocery",image:"cooking-oil.jpg"},
  {name:"Fresh Fruits",price:300,category:"Grocery",image:"fresh-fruits.jpg"},
  {name:"Face Cream",price:450,category:"Beauty",image:"face-cream.jpg"},
  {name:"Perfume",price:950,category:"Beauty",image:"perfume.jpg"},
  {name:"Skin Care Set",price:1200,category:"Beauty",image:"skin-care-set.jpg"},
  {name:"Rice Cooker",price:2500,category:"Home & Kitchen",image:"rice-cooker.jpg"},
  {name:"Electric Kettle",price:1100,category:"Home & Kitchen",image:"electric-kettle.jpg"},
  {name:"Table Lamp",price:850,category:"Home & Kitchen",image:"table-lamp.jpg"},
  {name:"Baby Dress",price:600,category:"Baby Products",image:"baby-dress.jpg"},
  {name:"Baby Toy",price:350,category:"Baby Products",image:"baby-toy.jpg"},
  {name:"Baby Stroller",price:4500,category:"Baby Products",image:"baby-stroller.jpg"},
  {name:"Football",price:700,category:"Sports",image:"football.jpg"},
  {name:"Cricket Bat",price:1500,category:"Sports",image:"cricket-bat.jpg"},
  {name:"Gym Dumbbell",price:900,category:"Sports",image:"gym-dumbbell.jpg"},
  {name:"Car Seat Cover",price:1800,category:"Automotive",image:"car-seat-cover.jpg"},
  {name:"Car Charger",price:500,category:"Automotive",image:"car-charger.jpg"},
  {name:"Car Cleaning Kit",price:750,category:"Automotive",image:"car-cleaning-kit.jpg"},
  {name:"English Grammar Book",price:350,category:"Books",image:"english-grammar-book.jpg"},
  {name:"Story Book",price:250,category:"Books",image:"story-book.jpg"},
  {name:"Computer Learning",price:500,category:"Books",image:"computer-learning.jpg"},
  {name:"Remote Control Car",price:1200,category:"Toys",image:"remote-control-car.jpg"},
  {name:"Building Blocks",price:650,category:"Toys",image:"building-blocks.jpg"},
  {name:"Teddy Bear",price:800,category:"Toys",image:"teddy-bear.jpg"}
];

let cart = [];

function showProducts(list = products) {
  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = list.map(product => `
    <div class="product">
      <img src="images/${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <button onclick="showProductDetails('${product.name}')">View Details</button>
      <p>৳ ${product.price}</p>
      <small>${product.category}</small>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
    </div>
  `).join("");
}

function showProductDetails(name) {
  const product = products.find(item => item.name === name);
  if (!product) return;

  const modal = document.getElementById("product-modal");
  const details = document.getElementById("product-details");

  details.innerHTML = `
    <img src="images/${product.image}" style="width:100%;height:220px;object-fit:contain;">
    <h2>${product.name}</h2>
    <h3>Price: ৳ ${product.price}</h3>
    <p>Category: ${product.category}</p>
    <button onclick="addToCart('${product.name}')">Add to Cart</button>
  `;

  modal.style.display = "flex";
}

function closeProductDetails() {
  document.getElementById("product-modal").style.display = "none";
}

function addToCart(name) {
  const product = products.find(item => item.name === name);
  if (!product) return;

  cart.push(product);
  updateCart();
  alert(name + " added to cart!");
  closeProductDetails();
}

function updateCart() {
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");
  const cartProducts = document.getElementById("cart-products");

  if (count) count.textContent = cart.length;

  if (total) {
    total.textContent = cart.reduce((sum, item) => sum + item.price, 0);
  }

  if (cartProducts) {
    cartProducts.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Price: ৳ ${item.price}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `).join("");
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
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

function filterCategory(category) {
  if (category === "All") {
    showProducts(products);
  } else {
    showProducts(products.filter(product => product.category === category));
  }
}

document.addEventListener("DOMContentLoaded", function() {
  showProducts();
  updateCart();
  loadProductsFromDatabase();
});
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  document.getElementById("checkout-form").style.display = "block";
}
async function placeOrder() {
  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (!name || !phone || !address) {
    alert("Please fill in all information.");
    return;
  }

  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const { error } = await supabaseClient
    .from("orders")
    .insert([{
      customer_name: name,
      customer_phone: phone,
      customer_address: address,
      total_amount: total
    }]);

  if (error) {
    alert("Order failed: " + error.message);
    return;
  }

  alert("Order saved successfully! Thank you, " + name + ".");

  cart = [];
  updateCart();

  document.getElementById("customer-name").value = "";
  document.getElementById("customer-phone").value = "";
  document.getElementById("customer-address").value = "";
  document.getElementById("checkout-form").style.display = "none";
}
let pendingFactorId = null;
let pendingChallengeId = null;

async function adminLogin(email, password) {
  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    alert("Login failed: " + error.message);
    return;
  }

  const { data, error: factorError } =
    await supabaseClient.auth.mfa.listFactors();

  if (factorError) {
    alert("MFA check failed: " + factorError.message);
    return;
  }

  const verified = data.totp.find(f => f.status === "verified");

  if (!verified) {
    await setupAdminAuthenticator();
    return;
  }

  pendingFactorId = verified.id;

  const { data: challenge, error: challengeError } =
    await supabaseClient.auth.mfa.challenge({
      factorId: pendingFactorId
    });

  if (challengeError) {
    alert("OTP challenge failed: " + challengeError.message);
    return;
  }

  pendingChallengeId = challenge.id;

  document.getElementById("mfa-verify").style.display = "block";
}

async function setupAdminAuthenticator() {
  const { data, error } = await supabaseClient.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: "BD MART Admin 2"
  });

  if (error) {
    alert("MFA setup failed: " + error.message);
    return;
  }

  pendingFactorId = data.id;

  document.getElementById("mfa-qr").innerHTML =
    `<img src="${data.totp.qr_code}" alt="Authenticator QR Code">`;

  document.getElementById("mfa-setup").style.display = "block";
}

async function verifyAdminSetup() {
  const code = document.getElementById("setup-otp").value.trim();

  const { data: challenge, error: challengeError } =
    await supabaseClient.auth.mfa.challenge({
      factorId: pendingFactorId
    });

  if (challengeError) {
    alert("Challenge failed: " + challengeError.message);
    return;
  }

  const { error } = await supabaseClient.auth.mfa.verify({
    factorId: pendingFactorId,
    challengeId: challenge.id,
    code
  });

  if (error) {
    alert("OTP verification failed: " + error.message);
    return;
  }

  document.getElementById("mfa-setup").style.display = "none";
  alert("Google Authenticator setup successful!");
}

async function verifyAdminLogin() {
  const code = document.getElementById("admin-otp").value.trim();

  const { error } = await supabaseClient.auth.mfa.verify({
    factorId: pendingFactorId,
    challengeId: pendingChallengeId,
    code
  });

  if (error) {
    alert("OTP verification failed: " + error.message);
    return;
  }

  document.getElementById("mfa-verify").style.display = "none";
document.getElementById("admin-login").style.display = "none";
document.getElementById("admin-dashboard").style.display = "block";
alert("BD MART Admin Login Successful!");
}
async function loadOrders() {
  const content = document.getElementById("admin-content");

  content.textContent = "Loading orders...";

  const { data, error } = await supabaseClient
    .from("orders")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    content.textContent = "Error: " + error.message;
    return;
  }

  content.innerHTML = "";

  if (!data || data.length === 0) {
    content.textContent = "No customer orders found.";
    return;
  }

  data.forEach(order => {
    const item = document.createElement("div");
    item.style.border = "1px solid #ccc";
    item.style.padding = "12px";
    item.style.margin = "10px 0";

    const details = document.createElement("p");
    details.textContent =
      "Order ID: " + order.id +
      " | Name: " + order.customer_name +
      " | Phone: " + order.customer_phone +
      " | Address: " + order.customer_address +
      " | Total: ৳" + order.total_amount;

    item.appendChild(details);
    content.appendChild(item);
  });
}
function showAddProduct() {
  const content = document.getElementById("admin-content");

  content.innerHTML = `
    <h3>Add New Product</h3>

    <input id="new-product-name" placeholder="Product Name">

    <input id="new-product-price" type="number" placeholder="Price">

    <input id="new-product-category" placeholder="Category">

    <input id="new-product-image" placeholder="Image File Name">

    <button onclick="saveNewProduct()">Save Product</button>
  `;
}
async function saveNewProduct() {
  const name = document.getElementById("new-product-name").value.trim();
  const price = Number(document.getElementById("new-product-price").value);
  const category = document.getElementById("new-product-category").value.trim();
  const image = document.getElementById("new-product-image").value.trim();

  if (!name || !price || price <= 0 || !category) {
    alert("Please enter valid product details.");
    return;
  }

  const { error } = await supabaseClient
    .from("products")
    .insert([{ name, price, category, image }]);

  if (error) {
    alert("Product save failed: " + error.message);
    return;
  }

  products.push({ name, price, category, image });

  showProducts();
  alert("Product added successfully!");
}
async function loadProductsFromDatabase() {
  const { data, error } = await supabaseClient
    .from("products")
    .select("*");

  if (error) {
    console.log("Product loading error:", error.message);
    return;
  }

  data.forEach(item => {
    const exists = products.some(p => p.name === item.name);

    if (!exists) {
      products.push({
        name: item.name,
        price: Number(item.price),
        category: item.category,
        image: item.image || "samsung-mobile.png"
      });
    }
  });

  showProducts();
}
