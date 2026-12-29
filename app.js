function updateCart() {
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");
  const cartProducts = document.getElementById("cart-products");

  if (count) count.textContent = cart.length;

  if (total) {
    total.textContent = cart.reduce(
      (sum, item) => sum + item.price, 0
    );
  }

  if (cartProducts) {
    cartProducts.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <h3>${item.name}</h3>
        <p>Price: ৳ ${item.price}</p>
        <button onclick="removeFromCart(${index})">
          Remove
        </button>
      </div>
    `).join("");
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}
