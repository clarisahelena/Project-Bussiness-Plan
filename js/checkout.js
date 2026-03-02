// CHECKOUT KE GOOGLE SHEETS

async function checkoutSpreadsheet() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  // Ambil nama pembeli
  const buyerName = document.getElementById("buyerName").value.trim();
  if (!buyerName) {
    alert("⚠️ Mohon isi nama pembeli terlebih dahulu!");
    document.getElementById("buyerName").focus();
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Format data untuk dikirim ke Google Sheets
  const orderData = {
    timestamp: new Date().toISOString(),
    date: new Date().toLocaleDateString("id-ID"),
    time: new Date().toLocaleTimeString("id-ID"),
    buyerName: buyerName,
    items: cart.map((item) => ({
      product: item.name,
      variant: item.variant,
      quantity: item.quantity,
      price: item.price,
      subtotal: item.price * item.quantity,
    })),
    total: total,
  };

  // Tampilkan konfirmasi pesanan
  let confirmMessage = `📋 PESANAN ANDA:\n\n`;
  confirmMessage += `👤 Nama: ${buyerName}\n\n`;
  cart.forEach((item) => {
    confirmMessage += `${item.emoji} ${item.name}\n`;
    confirmMessage += `   Isian: ${item.variant}\n`;
    confirmMessage += `   Jumlah: ${item.quantity} x Rp${item.price.toLocaleString("id-ID")}\n`;
    confirmMessage += `   Subtotal: Rp${(item.price * item.quantity).toLocaleString("id-ID")}\n\n`;
  });
  confirmMessage += `💰 TOTAL: Rp${total.toLocaleString("id-ID")}\n\n`;
  confirmMessage += `Klik OK untuk checkout.`;

  if (!confirm(confirmMessage)) {
    return;
  }

  // Tampilkan loading pada tombol
  const checkoutBtn = document.querySelector(".checkout-main-btn");
  const originalText = checkoutBtn.textContent;
  checkoutBtn.textContent = "MEMPROSES...";
  checkoutBtn.disabled = true;

  try {
    // Kirim data ke Google Apps Script
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors", // Diperlukan agar tidak kena blokir CORS
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderData),
    });

    // Karena mode 'no-cors', kita anggap sukses jika tidak ada error
    alert(
      "✅ Pesanan berhasil!\n\nData telah dikirim ke dalam sistem.\nTerima kasih telah memesan!",
    );

    // Reset keranjang dan form
    cart = [];
    updateCartUI();
    document.getElementById("buyerName").value = "";
    toggleCart();
  } catch (error) {
    console.error("Error:", error);
    alert(
      "❌ Gagal mengirim pesanan.\n\nError: " +
        error.message +
        "\n\nCoba lagi atau hubungi admin.",
    );
  } finally {
    checkoutBtn.textContent = originalText;
    checkoutBtn.disabled = false;
  }
}
