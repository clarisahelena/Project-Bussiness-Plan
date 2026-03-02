// RENDER PRODUK

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = products
    .map(
      (product) => `
        <div class="product-card ${product.featured ? "featured" : ""} vintage-border">
            <div class="product-image ${product.colorClass}">${product.emoji}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-desc">${product.desc}</p>
            <div class="product-price">Rp${product.price.toLocaleString("id-ID")}</div>
            <button class="add-to-cart" onclick="openVariantModal(${product.id})">
                + Pilih Varian
            </button>
        </div>
    `,
    )
    .join("");
}
