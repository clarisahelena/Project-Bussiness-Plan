// KERANJANG BELANJA

let cart = [];

function updateCartUI() {
  const cartCount = document.getElementById("cartCount");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;

  const cartItems = document.getElementById("cartItems");
  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p style="text-align: center; color: var(--forest-green); font-style: italic; padding: 2rem;">Keranjang masih kosong...</p>';
  } else {
    cartItems.innerHTML = cart
      .map(
        (item, index) => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.emoji} ${item.name}</h4>
                    <div class="cart-item-variant">Isian: ${item.variant}</div>
                    <div class="cart-item-price">Rp${(item.price * item.quantity).toLocaleString("id-ID")}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Hapus</button>
            </div>
        `,
      )
      .join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("totalPrice").textContent =
    `Total: Rp${total.toLocaleString("id-ID")}`;
}

function updateQuantity(index, change) {
  const item = cart[index];
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(index);
    } else {
      updateCartUI();
    }
  }
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function toggleCart() {
  const modal = document.getElementById("cartModal");
  modal.classList.toggle("active");
}
