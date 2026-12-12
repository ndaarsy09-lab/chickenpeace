/* =========================================================
   1. DATA MENU & KONSTANTA STORAGE (CHICKEN PEACE)
   ========================================================= */
const MENU_ITEMS = [
  {
    id: "PKT-01",
    name: "Paket",
    category: "paket",
    price: 24000,
    image: "assets/paket-dada.jpg",
    featured: true,
    desc: "Ayam crispy + nasi hangat + sambal + es teh segar."
  },
  {
    id: "PKT-02",
    name: "Paket Peace Paha",
    category: "paket",
    price: 22000,
    image: "assets/paket-paha.jpg",
    featured: false,
    desc: "1 Potong Paha Krispi + Nasi Hangat + Sambal Geprek + Es Teh."
  },
  {
    id: "PKT-03",
    name: "Paket Keluarga 5 Ayam",
    category: "paket",
    price: 98000,
    image: "assets/paket-keluarga.jpg",
    featured: false,
    desc: "5 Potong Ayam Pilihan + 4 Nasi + 2 Sambal + 4 Es Teh."
  },
  {
    id: "SAT-01",
    name: "Ayam Krispi Dada",
    category: "satuan",
    price: 15000,
    image: "assets/ayam-dada.jpg",
    featured: true,
    desc: "Daging tebal dengan balutan tepung krispi gurih renyah."
  },
  {
    id: "SAT-03",
    name: "Sayap Ayam Madu Pedas",
    category: "satuan",
    price: 12000,
    image: "assets/sayap-madu.jpg",
    featured: true,
    desc: "Sayap ayam goreng berbalut saus manis pedas menggoda."
  },
  {
    id: "SAT-02",
    name: "Ayam Krispi Paha",
    category: "satuan",
    price: 14000,
    image: "assets/ayam-paha.jpg",
    featured: false,
    desc: "Potongan paha juicy gurih meresap sampai ke tulang."
  },
  {
    id: "MIN-01",
    name: "Nasi Putih Hangat",
    category: "minuman",
    price: 6000,
    image: "assets/nasi-putih.jpg",
    featured: false,
    desc: "Porsi nasi pulen hangat tambahan."
  },
  {
    id: "MIN-02",
    name: "Es Teh Manis Jumbo",
    category: "minuman",
    price: 7000,
    image: "assets/es-teh.jpg",
    featured: false,
    desc: "Teh segar dingin pelepas dahaga."
  }
];

const STORAGE_KEYS = {
  CART: "chicken_peace_cart_v1",
  TRANSACTIONS: "chicken_peace_transactions_v1"
};

const AppState = {
  cart: [],
  activeCategory: "all"
};

/* =========================================================
   2. HELPER FUNCTIONS & LOCALSTORAGE
   ========================================================= */
function formatRupiah(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function getFallbackImage(label) {
  const safeText = encodeURIComponent(label || "Chicken Peace");
  return `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='220' viewBox='0 0 400 220'%3E%3Crect fill='%23fce7f3' width='400' height='220'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239d174d' font-family='sans-serif' font-size='20' font-weight='bold'%3E${safeText}%3C/text%3E%3C/svg%3E`;
}

function loadCart() {
  const saved = localStorage.getItem(STORAGE_KEYS.CART);
  AppState.cart = saved ? JSON.parse(saved) : [];
}

function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(AppState.cart));
}

function loadTransactions() {
  const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
  return saved ? JSON.parse(saved) : [];
}

function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
}

function updateNavCartBadge() {
  const badges = document.querySelectorAll("#navCartCount");
  let totalQty = 0;
  for (let i = 0; i < AppState.cart.length; i++) {
    totalQty += Number(AppState.cart[i].qty || 0);
  }
  for (let i = 0; i < badges.length; i++) {
    badges[i].textContent = totalQty;
  }
}

/* =========================================================
   3. RENDER BERANDA & KATALOG MENU
   ========================================================= */
function renderFeaturedHome() {
  const container = document.getElementById("homeFeaturedMenu");
  if (!container) return;

  container.innerHTML = "";
  let count = 0;

  for (let i = 0; i < MENU_ITEMS.length; i++) {
    const item = MENU_ITEMS[i];
    if (!item.featured) continue;

    const fallbackSrc = getFallbackImage(item.name);
    const card = document.createElement("article");
    card.className = "featured-card";
    card.innerHTML = `
      <div class="featured-img-wrap">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="featured-img"
          onerror="this.onerror=null;this.src='${fallbackSrc}';"
        />
      </div>
      <div class="featured-body">
        <div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="featured-foot">
          <span class="price">${formatRupiah(item.price)}</span>
          <a href="menu.html" class="btn-pink btn-sm">Pesan</a>
        </div>
      </div>
    `;
    container.appendChild(card);
    count++;
    if (count === 3) break;
  }
}

function renderMenu() {
  const menuListEl = document.getElementById("menuList");
  if (!menuListEl) return;

  menuListEl.innerHTML = "";

  for (let i = 0; i < MENU_ITEMS.length; i++) {
    const item = MENU_ITEMS[i];
    if (AppState.activeCategory !== "all" && item.category !== AppState.activeCategory) {
      continue;
    }

    const fallbackSrc = getFallbackImage(item.name);
    const card = document.createElement("article");
    card.className = "featured-card";
    card.innerHTML = `
      <div class="featured-img-wrap">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="featured-img"
          onerror="this.onerror=null;this.src='${fallbackSrc}';"
        />
      </div>
      <div class="featured-body">
        <div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div class="featured-foot">
          <span class="price">${formatRupiah(item.price)}</span>
          <button type="button" class="btn-pink btn-sm add-cart-btn" data-id="${item.id}">
            + Tambah
          </button>
        </div>
      </div>
    `;
    menuListEl.appendChild(card);
  }
}

/* =========================================================
   4. LOGIKA KERANJANG, KALKULASI & VALIDASI FORM
   ========================================================= */
function addToCart(menuId) {
  let foundMenu = null;
  for (let i = 0; i < MENU_ITEMS.length; i++) {
    if (MENU_ITEMS[i].id === menuId) {
      foundMenu = MENU_ITEMS[i];
      break;
    }
  }
  if (!foundMenu) return;

  let existingItem = null;
  for (let i = 0; i < AppState.cart.length; i++) {
    if (AppState.cart[i].id === menuId) {
      existingItem = AppState.cart[i];
      break;
    }
  }

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    AppState.cart.push({
      id: foundMenu.id,
      name: foundMenu.name,
      price: foundMenu.price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
}

function updateCartQty(menuId, delta) {
  const updated = [];
  for (let i = 0; i < AppState.cart.length; i++) {
    const item = AppState.cart[i];
    if (item.id === menuId) {
      const nextQty = item.qty + delta;
      if (nextQty > 0) {
        updated.push({ ...item, qty: nextQty });
      }
    } else {
      updated.push(item);
    }
  }
  AppState.cart = updated;
  saveCart();
  renderCart();
}

function clearCart() {
  AppState.cart = [];
  saveCart();
  renderCart();
}

function calculateTotals() {
  let subtotal = 0;
  for (let i = 0; i < AppState.cart.length; i++) {
    subtotal += AppState.cart[i].price * AppState.cart[i].qty;
  }
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

function renderCart() {
  updateNavCartBadge();

  const cartItemsEl = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("subtotalText");
  const taxEl = document.getElementById("taxText");
  const totalEl = document.getElementById("totalText");

  if (!cartItemsEl || !subtotalEl || !taxEl || !totalEl) return;

  if (AppState.cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-text">Keranjang masih kosong.</p>`;
  } else {
    cartItemsEl.innerHTML = "";
    for (let i = 0; i < AppState.cart.length; i++) {
      const item = AppState.cart[i];
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong><br />
          <small>${formatRupiah(item.price)} x ${item.qty} = ${formatRupiah(item.price * item.qty)}</small>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn dec-btn" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn inc-btn" data-id="${item.id}">+</button>
        </div>
      `;
      cartItemsEl.appendChild(row);
    }
  }

  const totals = calculateTotals();
  subtotalEl.textContent = formatRupiah(totals.subtotal);
  taxEl.textContent = formatRupiah(totals.tax);
  totalEl.textContent = formatRupiah(totals.total);
}

function clearFormErrors() {
  document.getElementById("nameError").textContent = "";
  document.getElementById("typeError").textContent = "";
  document.getElementById("addressError").textContent = "";
  document.getElementById("paymentError").textContent = "";
  document.getElementById("cartError").textContent = "";
}

function validateOrderForm(data) {
  clearFormErrors();
  let isValid = true;

  if (AppState.cart.length === 0) {
    document.getElementById("cartError").textContent = "Tambahkan minimal 1 menu ke keranjang.";
    isValid = false;
  }

  if (data.customerName.trim().length < 2) {
    document.getElementById("nameError").textContent = "Nama pelanggan wajib diisi (minimal 2 karakter).";
    isValid = false;
  }

  if (!data.orderType) {
    document.getElementById("typeError").textContent = "Pilih tipe pesanan terlebih dahulu.";
    isValid = false;
  }

  if (data.tableOrAddress.trim().length < 2) {
    document.getElementById("addressError").textContent = "Nomor meja atau alamat wajib diisi.";
    isValid = false;
  }

  if (!data.paymentMethod) {
    document.getElementById("paymentError").textContent = "Pilih metode pembayaran.";
    isValid = false;
  }

  return isValid;
}

function initEventListeners() {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", function () {
      for (let j = 0; j < filterButtons.length; j++) {
        filterButtons[j].classList.remove("active");
      }
      this.classList.add("active");
      AppState.activeCategory = this.getAttribute("data-category");
      renderMenu();
    });
  }

  const menuListEl = document.getElementById("menuList");
  if (menuListEl) {
    menuListEl.addEventListener("click", function (e) {
      const btn = e.target.closest(".add-cart-btn");
      if (btn) {
        addToCart(btn.getAttribute("data-id"));
      }
    });
  }

  const cartItemsEl = document.getElementById("cartItems");
  if (cartItemsEl) {
    cartItemsEl.addEventListener("click", function (e) {
      const incBtn = e.target.closest(".inc-btn");
      const decBtn = e.target.closest(".dec-btn");
      if (incBtn) {
        updateCartQty(incBtn.getAttribute("data-id"), 1);
      } else if (decBtn) {
        updateCartQty(decBtn.getAttribute("data-id"), -1);
      }
    });
  }

  const clearCartBtn = document.getElementById("clearCartBtn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
  }

  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = {
        customerName: document.getElementById("customerName").value,
        orderType: document.getElementById("orderType").value,
        tableOrAddress: document.getElementById("tableOrAddress").value,
        paymentMethod: document.getElementById("paymentMethod").value,
        notes: document.getElementById("notes").value.trim()
      };

      if (!validateOrderForm(formData)) {
        return;
      }

      const totals = calculateTotals();
      const now = new Date();
      const newTransaction = {
        code:
          "CP-" +
          now.getFullYear() +
          String(now.getMonth() + 1).padStart(2, "0") +
          String(now.getDate()).padStart(2, "0") +
          "-" +
          Math.floor(100 + Math.random() * 900),
        timestamp: now.toLocaleString("id-ID"),
        customerName: formData.customerName.trim(),
        orderType: formData.orderType,
        tableOrAddress: formData.tableOrAddress.trim(),
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
        items: AppState.cart.map((item) => ({ ...item })),
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total
      };

      const transactions = loadTransactions();
      transactions.unshift(newTransaction);
      saveTransactions(transactions);

      clearCart();
      orderForm.reset();
      clearFormErrors();

      const successBox = document.getElementById("orderSuccess");
      if (successBox) {
        successBox.hidden = false;
        successBox.innerHTML = `Transaksi <strong>${newTransaction.code}</strong> berhasil disimpan! <a href="transaksi.html">Lihat Riwayat Transaksi</a>`;
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  loadCart();
  renderFeaturedHome();
  renderMenu();
  renderCart();
  initEventListeners();
});

/* =========================================================
   5. RIWAYAT TRANSAKSI (jQuery)
   ========================================================= */
$(document).ready(function () {
  function renderTransactionsTable() {
    const $tbody = $("#transactionTableBody");
    if ($tbody.length === 0) return;

    const transactions = loadTransactions();
    const keyword = ($("#searchTransaction").val() || "").toLowerCase().trim();
    const paymentFilter = $("#filterPayment").val() || "all";

    let totalRevenue = 0;
    for (let i = 0; i < transactions.length; i++) {
      totalRevenue += Number(transactions[i].total || 0);
    }

    $("#totalOrdersCount").text(transactions.length);
    $("#totalRevenueText").text(formatRupiah(totalRevenue));

    const filtered = transactions.filter(function (trx) {
      const matchPayment = paymentFilter === "all" || trx.paymentMethod === paymentFilter;
      const matchKeyword =
        !keyword ||
        trx.code.toLowerCase().includes(keyword) ||
        trx.customerName.toLowerCase().includes(keyword);
      return matchPayment && matchKeyword;
    });

    $tbody.empty();

    if (filtered.length === 0) {
      $tbody.append(`
        <tr>
          <td colspan="8" class="empty-text">Belum ada data transaksi yang sesuai.</td>
        </tr>
      `);
      return;
    }

    for (let i = 0; i < filtered.length; i++) {
      const trx = filtered[i];
      const itemSummary = trx.items
        .map(function (it) {
          return `${it.name} (${it.qty}x)`;
        })
        .join(", ");

      const noteHtml = trx.notes ? `<br /><small><em>Catatan: ${trx.notes}</em></small>` : "";

      const $row = $(`
        <tr>
          <td><strong>${trx.code}</strong></td>
          <td>${trx.timestamp}</td>
          <td>${trx.customerName}</td>
          <td>${trx.orderType} — ${trx.tableOrAddress}</td>
          <td>${itemSummary}${noteHtml}</td>
          <td>${trx.paymentMethod}</td>
          <td><strong>${formatRupiah(trx.total)}</strong></td>
          <td>
            <button type="button" class="btn-danger btn-sm btn-delete-trx" data-code="${trx.code}">
              Hapus
            </button>
          </td>
        </tr>
      `);

      $tbody.append($row);
    }
  }

  $("#searchTransaction").on("input", function () {
    renderTransactionsTable();
  });

  $("#filterPayment").on("change", function () {
    renderTransactionsTable();
  });

  $("#transactionTableBody").on("click", ".btn-delete-trx", function () {
    const code = $(this).data("code");
    const current = loadTransactions();
    const remaining = current.filter(function (trx) {
      return trx.code !== code;
    });
    saveTransactions(remaining);
    renderTransactionsTable();
  });

  $("#resetHistoryBtn").on("click", function () {
    if (confirm("Yakin ingin menghapus seluruh riwayat transaksi?")) {
      localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
      renderTransactionsTable();
    }
  });

  renderTransactionsTable();
});