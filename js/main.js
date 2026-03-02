// INISIALISASI APLIKASI
// File ini dijalankan setelah semua script lain dimuat

document.addEventListener("DOMContentLoaded", function () {
  renderProducts();
  initSlideshow();
});

// Tutup modal saat klik di luar area modal
window.onclick = function (event) {
  const cartModal = document.getElementById("cartModal");
  const variantModal = document.getElementById("variantModal");

  if (event.target === cartModal) {
    cartModal.classList.remove("active");
  }
  if (event.target === variantModal) {
    closeVariantModal();
  }
};
