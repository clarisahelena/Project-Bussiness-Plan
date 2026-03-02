// MODAL VARIAN

let selectedProduct = null;
let selectedVariant = null;

function openVariantModal(productId) {
  selectedProduct = products.find((p) => p.id === productId);
  selectedVariant = null;

  const modal = document.getElementById("variantModal");
  const body = document.getElementById("variantBody");

  body.innerHTML = `
        <div class="variant-title">${selectedProduct.emoji} ${selectedProduct.name}</div>
        <div class="variant-title">Pilih Isian:</div>
        <div class="variant-options">
            ${selectedProduct.variants
              .map(
                (variant, index) => `
                <label class="variant-option" onclick="selectVariant('${variant}', ${index})" id="variant-${index}">
                    <input type="radio" name="variant" value="${variant}" onchange="selectVariant('${variant}', ${index})">
                    <span>${variant}</span>
                </label>
            `,
              )
              .join("")}
        </div>
        <div class="variant-quantity">
            <label>Jumlah:</label>
            <input type="number" id="variantQty" value="1" min="1" max="10">
        </div>
        <button class="add-variant-btn" id="addVariantBtn" onclick="addToCartWithVariant()" disabled>
            Tambah ke Keranjang
        </button>
    `;

  modal.classList.add("active");
}

function selectVariant(variant, index) {
  selectedVariant = variant;

  // Update visual selection
  document.querySelectorAll(".variant-option").forEach((opt, idx) => {
    if (idx === index) {
      opt.classList.add("selected");
    } else {
      opt.classList.remove("selected");
    }
  });

  // Enable button
  document.getElementById("addVariantBtn").disabled = false;
}

function addToCartWithVariant() {
  if (!selectedVariant || !selectedProduct) return;

  const qty = parseInt(document.getElementById("variantQty").value) || 1;

  const cartItem = {
    id: Date.now(),
    productId: selectedProduct.id,
    name: selectedProduct.name,
    variant: selectedVariant,
    price: selectedProduct.price,
    quantity: qty,
    emoji: selectedProduct.emoji,
  };

  cart.push(cartItem);
  updateCartUI();
  closeVariantModal();

  // Visual feedback pada tombol keranjang
  const cartBtn = document.querySelector(".cart-btn");
  cartBtn.style.transform = "scale(1.2)";
  setTimeout(() => {
    cartBtn.style.transform = "";
  }, 300);
}

function closeVariantModal() {
  document.getElementById("variantModal").classList.remove("active");
  selectedProduct = null;
  selectedVariant = null;
}
