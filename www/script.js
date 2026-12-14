const STATIC_QRIS_WARKOVAN = "00020101021126570011ID.DANA.WWW011893600915303679110702090367911070303UMI51440014ID.CO.QRIS.WWW0215ID10266343786510303UMI5204581253033605802ID5917Warkovan, Makanan6014Kota Tangerang61051515563042082";

function hitungCRC16(str) {
    let crc = 0xFFFF;
    for (let c = 0; c < str.length; c++) {
        crc ^= str.charCodeAt(c) << 8;
        for (let i = 0; i < 8; i++) {
            if (crc & 0x8000) {
                crc = (crc << 1) ^ 0x1021;
            } else {
                crc = crc << 1;
            }
        }
    }
    let hex = (crc & 0xFFFF).toString(16).toUpperCase();
    return hex.padStart(4, "0");
}

function buatStringQRISDinamis(qrisStatis, nominal) {
    if (!nominal || nominal <= 0) return qrisStatis;

    let qris = qrisStatis.slice(0, -4);
    qris = qris.replace("010211", "010212");

    const nominalStr = String(Math.round(nominal));
    const panjangStr = String(nominalStr.length).padStart(2, "0");
    const tagNominal = "54" + panjangStr + nominalStr;

    const indexNegara = qris.indexOf("5802ID");
    if (indexNegara !== -1) {
        qris = qris.slice(0, indexNegara) + tagNominal + qris.slice(indexNegara);
    }

    const checksumBaru = hitungCRC16(qris);
    return qris + checksumBaru;
}

const menuPOS = [
    { id: 1, nama: "Good-day Freeze (Ice)", kategori: "kopi", tag: "ICE", harga: 9000 },
    { id: 2, nama: "Good-day Cappucino (Ice)", kategori: "kopi", tag: "ICE", harga: 9000 },
    { id: 3, nama: "ABC Klepon (Ice)", kategori: "kopi", tag: "ICE", harga: 9000 },
    { id: 4, nama: "Luwak White Coffe (Ice)", kategori: "kopi", tag: "ICE", harga: 8000 },
    { id: 5, nama: "Good-Day Latte (Ice)", kategori: "kopi", tag: "ICE", harga: 8000 },
    { id: 6, nama: "Nescaffe (Ice)", kategori: "kopi", tag: "ICE", harga: 8000 },
    { id: 7, nama: "Kopi Liong (Ice)", kategori: "kopi", tag: "ICE", harga: 7000 },
    { id: 8, nama: "Kapal Api Mix (Ice)", kategori: "kopi", tag: "ICE", harga: 7000 },
    { id: 9, nama: "Kapal Api Classic (Ice)", kategori: "kopi", tag: "ICE", harga: 5000 },

    { id: 10, nama: "Good-day Freeze (Hot)", kategori: "kopi", tag: "HOT", harga: 7000 },
    { id: 11, nama: "Good-day Cappucino (Hot)", kategori: "kopi", tag: "HOT", harga: 7000 },
    { id: 12, nama: "ABC Klepon (Hot)", kategori: "kopi", tag: "HOT", harga: 7000 },
    { id: 13, nama: "Luwak White Coffe (Hot)", kategori: "kopi", tag: "HOT", harga: 6000 },
    { id: 14, nama: "Good-Day Latte (Hot)", kategori: "kopi", tag: "HOT", harga: 6000 },
    { id: 15, nama: "Nescaffe (Hot)", kategori: "kopi", tag: "HOT", harga: 6000 },
    { id: 16, nama: "Kopi Liong (Hot)", kategori: "kopi", tag: "HOT", harga: 5000 },
    { id: 17, nama: "Kapal Api Mix (Hot)", kategori: "kopi", tag: "HOT", harga: 5000 },
    { id: 18, nama: "Kapal Api Classic (Hot)", kategori: "kopi", tag: "HOT", harga: 4000 },

    { id: 19, nama: "Max Tea Tarik (Ice)", kategori: "non-coffee", tag: "ICE", harga: 9000 },
    { id: 20, nama: "Milo / Ovaltine (Ice)", kategori: "non-coffee", tag: "ICE", harga: 8000 },
    { id: 21, nama: "Energen (Ice)", kategori: "non-coffee", tag: "ICE", harga: 8000 },
    { id: 22, nama: "Drink Beng-Beng (Ice)", kategori: "non-coffee", tag: "ICE", harga: 8000 },
    { id: 23, nama: "Anget Sari / Jahe (Ice)", kategori: "non-coffee", tag: "ICE", harga: 7000 },
    { id: 24, nama: "Nutrisari All Variant (Ice)", kategori: "non-coffee", tag: "ICE", harga: 7000 },
    { id: 25, nama: "Es Teh Manis", kategori: "non-coffee", tag: "ICE", harga: 5000 },
    { id: 26, nama: "Es Teh Tawar", kategori: "non-coffee", tag: "ICE", harga: 4000 },

    { id: 27, nama: "Max Tea Tarik (Hot)", kategori: "non-coffee", tag: "HOT", harga: 7000 },
    { id: 28, nama: "Milo / Ovaltine (Hot)", kategori: "non-coffee", tag: "HOT", harga: 6000 },
    { id: 29, nama: "Energen (Hot)", kategori: "non-coffee", tag: "HOT", harga: 6000 },
    { id: 30, nama: "Drink Beng-Beng (Hot)", kategori: "non-coffee", tag: "HOT", harga: 6000 },
    { id: 31, nama: "Anget Sari / Jahe (Hot)", kategori: "non-coffee", tag: "HOT", harga: 5000 },
    { id: 32, nama: "Nutrisari All Variant (Hot)", kategori: "non-coffee", tag: "HOT", harga: 5000 },
    { id: 33, nama: "Teh Manis Panas", kategori: "non-coffee", tag: "HOT", harga: 4000 },
    { id: 34, nama: "Teh Tawar Panas", kategori: "non-coffee", tag: "HOT", harga: 3000 },

    { id: 35, nama: "Mix Platter", catatan: "Kentang-Sosis-Nugget", kategori: "snack", tag: "SNACK", harga: 20000 },
    { id: 36, nama: "Sistagor", kategori: "snack", tag: "SNACK", harga: 15000 },
    { id: 37, nama: "Rot-Bar 3 Rasa", catatan: "Coklat-Keju-Stroberi", kategori: "snack", tag: "SNACK", harga: 15000 },
    { id: 38, nama: "Peyek", kategori: "snack", tag: "SNACK", harga: 15000 },
    { id: 39, nama: "French Fries", kategori: "snack", tag: "SNACK", harga: 13000 },
    { id: 40, nama: "Rot-Bar 2 Rasa", kategori: "snack", tag: "SNACK", harga: 12000 },
    { id: 41, nama: "Rot-Bar 1 Rasa", kategori: "snack", tag: "SNACK", harga: 10000 },
    { id: 42, nama: "Piscok", kategori: "snack", tag: "SNACK", harga: 10000 },
    { id: 43, nama: "Otak-otak", kategori: "snack", tag: "SNACK", harga: 10000 },
    { id: 44, nama: "Bawang Goreng", kategori: "snack", tag: "SNACK", harga: 10000 },
    { id: 45, nama: "Cireng", kategori: "snack", tag: "SNACK", harga: 8000 },
    { id: 46, nama: "Kacang", kategori: "snack", tag: "SNACK", harga: 8000 },
    { id: 47, nama: "Kripik", kategori: "snack", tag: "SNACK", harga: 7000 },
    { id: 48, nama: "Kacang Garuda", kategori: "snack", tag: "SNACK", harga: 3000 },
    { id: 49, nama: "Sukro", kategori: "snack", tag: "SNACK", harga: 2000 },

    { id: 50, nama: "Nasi Karage", kategori: "main", tag: "MAIN", harga: 20000 },
    { id: 51, nama: "Indomie Double", kategori: "main", tag: "MAIN", harga: 18000 },
    { id: 52, nama: "Indomie Goreng / Kuah", kategori: "main", tag: "MAIN", harga: 10000 },
    { id: 53, nama: "Nasi Telur Dadar / Ceplok", kategori: "main", tag: "MAIN", harga: 10000 },
    { id: 54, nama: "Topping Corned Beef", kategori: "main", tag: "TOPPING", harga: 5000 },
    { id: 55, nama: "Topping Egg (Telur)", kategori: "main", tag: "TOPPING", harga: 4000 },
    { id: 56, nama: "Topping Sausage (Sosis)", kategori: "main", tag: "TOPPING", harga: 3000 },
    { id: 57, nama: "Topping Cheese (Keju)", kategori: "main", tag: "TOPPING", harga: 3000 }
];

let cart = [];
let activeCategory = "all";
let searchQuery = "";
let paymentMethod = "Tunai";
let transactions = JSON.parse(localStorage.getItem("warkovan_pos_history")) || [];
let activeReceiptTrx = null;

const menuGrid = document.getElementById("pos-menu-grid");
const searchInput = document.getElementById("search-input");
const tabBtns = document.querySelectorAll(".tab-btn");
const cartItemsEl = document.getElementById("cart-items");
const totalQtyEl = document.getElementById("total-qty");
const totalPriceEl = document.getElementById("total-price");
const mCartCountEl = document.getElementById("m-cart-count");
const mCartTotalEl = document.getElementById("m-cart-total");
const payBtns = document.querySelectorAll(".pay-btn");
const cashSection = document.getElementById("cash-section");
const qrisSection = document.getElementById("qris-section");
const qrisDynamicBox = document.getElementById("qris-dynamic-box");
const qrisFallbackImg = document.getElementById("qris-fallback-img");
const qrisNominalEl = document.getElementById("qris-nominal");
const cashInput = document.getElementById("cash-input");
const changeAmountEl = document.getElementById("change-amount");
const btnCheckout = document.getElementById("btn-checkout");
const customerNameInput = document.getElementById("customer-name");

const cartPanel = document.getElementById("cart-panel");
const cartBackdrop = document.getElementById("cart-backdrop");
const receiptModal = document.getElementById("receipt-modal");

function openMobileCart() {
    cartPanel.classList.add("open");
    cartBackdrop.classList.add("show");
}

function closeMobileCart() {
    cartPanel.classList.remove("open");
    cartBackdrop.classList.remove("show");
}

document.getElementById("btn-open-cart").addEventListener("click", openMobileCart);
document.getElementById("btn-close-cart").addEventListener("click", closeMobileCart);
cartBackdrop.addEventListener("click", closeMobileCart);

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function renderDynamicQR(nominal) {
    qrisNominalEl.textContent = formatRupiah(nominal);
    qrisDynamicBox.innerHTML = "";

    if (typeof QRCode !== "undefined") {
        qrisFallbackImg.style.display = "none";
        const payloadDinamis = buatStringQRISDinamis(STATIC_QRIS_WARKOVAN, nominal);
        new QRCode(qrisDynamicBox, {
            text: payloadDinamis,
            width: 185,
            height: 185,
            colorDark: "#000000",
            colorLight: "#FFFFFF",
            correctLevel: QRCode.CorrectLevel.M
        });
    } else {
        qrisFallbackImg.style.display = "block";
    }
}

function renderMenu() {
    menuGrid.innerHTML = "";

    const filtered = menuPOS.filter(item => {
        const matchCat = activeCategory === "all" || item.kategori === activeCategory;
        const matchSearch = item.nama.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });

    filtered.forEach(item => {
        const tagClass = item.tag === "ICE" ? "ice" : item.tag === "HOT" ? "hot" : "";
        const card = document.createElement("div");
        card.className = "menu-card";
        card.innerHTML = `
            <div>
                <div class="card-top">
                    <span class="card-tag ${tagClass}">${item.tag}</span>
                </div>
                <div class="card-title">${item.nama}</div>
                ${item.catatan ? `<div class="card-note">${item.catatan}</div>` : ""}
            </div>
            <div class="card-price">${formatRupiah(item.harga)}</div>
        `;
        card.addEventListener("click", () => addToCart(item));
        menuGrid.appendChild(card);
    });
}

function addToCart(item) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...item, qty: 1, note: "" });
    }
    renderCart();
}

function updateQty(id, delta) {
    const index = cart.findIndex(c => c.id === id);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    renderCart();
}

function updateNote(id, text) {
    const item = cart.find(c => c.id === id);
    if (item) item.note = text;
}

function renderCart() {
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<div class="empty-cart">Belum ada menu dipilih</div>`;
        totalQtyEl.textContent = "0";
        totalPriceEl.textContent = "Rp 0";
        mCartCountEl.textContent = "0 Item";
        mCartTotalEl.textContent = "Rp 0";
        updatePaymentSummary();
        return;
    }

    cartItemsEl.innerHTML = "";
    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalQty += item.qty;
        totalPrice += item.harga * item.qty;

        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <div class="cart-item-top">
                <span class="cart-item-name">${item.nama}</span>
                <span class="cart-item-sub">${formatRupiah(item.harga * item.qty)}</span>
            </div>
            <div class="cart-item-controls">
                <input type="text" class="item-note-input" placeholder="Catatan..." value="${item.note}" data-id="${item.id}">
                <div class="qty-box">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span class="qty-val">${item.qty}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
            </div>
        `;
        cartItemsEl.appendChild(row);
    });

    totalQtyEl.textContent = totalQty;
    totalPriceEl.textContent = formatRupiah(totalPrice);
    mCartCountEl.textContent = totalQty + " Item";
    mCartTotalEl.textContent = formatRupiah(totalPrice);

    document.querySelectorAll(".qty-btn.minus").forEach(btn => {
        btn.addEventListener("click", () => updateQty(Number(btn.dataset.id), -1));
    });
    document.querySelectorAll(".qty-btn.plus").forEach(btn => {
        btn.addEventListener("click", () => updateQty(Number(btn.dataset.id), 1));
    });
    document.querySelectorAll(".item-note-input").forEach(inp => {
        inp.addEventListener("input", (e) => updateNote(Number(e.target.dataset.id), e.target.value));
    });

    updatePaymentSummary();
}

function getTotalTagihan() {
    return cart.reduce((sum, item) => sum + (item.harga * item.qty), 0);
}

function updatePaymentSummary() {
    const total = getTotalTagihan();
    renderDynamicQR(total);

    if (total === 0) {
        btnCheckout.disabled = true;
        changeAmountEl.textContent = "Rp 0";
        return;
    }

    if (paymentMethod === "QRIS") {
        btnCheckout.disabled = false;
        changeAmountEl.textContent = "Rp 0";
    } else {
        const cashVal = Number(cashInput.value) || 0;
        const change = cashVal - total;
        if (change >= 0) {
            changeAmountEl.textContent = formatRupiah(change);
            changeAmountEl.style.color = "#26432D";
            btnCheckout.disabled = false;
        } else {
            changeAmountEl.textContent = "Kurang " + formatRupiah(Math.abs(change));
            changeAmountEl.style.color = "#C83E37";
            btnCheckout.disabled = true;
        }
    }
}

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.filter;
        renderMenu();
    });
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderMenu();
});

payBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        payBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        paymentMethod = btn.dataset.method;

        if (paymentMethod === "QRIS") {
            cashSection.style.display = "none";
            qrisSection.style.display = "block";
            renderDynamicQR(getTotalTagihan());
        } else {
            cashSection.style.display = "block";
            qrisSection.style.display = "none";
        }
        updatePaymentSummary();
    });
});

cashInput.addEventListener("input", updatePaymentSummary);

document.querySelectorAll(".quick-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const total = getTotalTagihan();
        if (btn.dataset.amount === "pas") {
            cashInput.value = total;
        } else {
            cashInput.value = btn.dataset.amount;
        }
        updatePaymentSummary();
    });
});

document.getElementById("btn-reset-cart").addEventListener("click", () => {
    cart = [];
    cashInput.value = "";
    customerNameInput.value = "";
    renderCart();
});

function formatBarisStruk(kiri, kanan) {
    const lebar = 32;
    const sisa = lebar - kiri.length - kanan.length;
    if (sisa <= 0) return kiri + " " + kanan;
    return kiri + " ".repeat(sisa) + kanan;
}

function buildThermalText(trx) {
    const garis = "--------------------------------";
    let lines = [];
    lines.push("WARKOVAN");
    lines.push("ngopi, ngemil, ngobrol!");
    lines.push("Jl. KH. Wahid Hasyim No.20");
    lines.push("Cipadu Jaya, Kota Tangerang");
    lines.push(garis);
    lines.push("No   : " + trx.id);
    lines.push("Tgl  : " + trx.tanggal);
    lines.push("Cust : " + trx.customer);
    lines.push("Bayar: " + trx.metode);
    lines.push(garis);

    trx.items.forEach(item => {
        lines.push(item.nama);
        if (item.note) {
            lines.push(" *" + item.note);
        }
        const qtyHarga = item.qty + " x " + item.harga.toLocaleString("id-ID");
        const subtotal = (item.qty * item.harga).toLocaleString("id-ID");
        lines.push(formatBarisStruk(qtyHarga, subtotal));
    });

    lines.push(garis);
    lines.push(formatBarisStruk("TOTAL", formatRupiah(trx.total)));
    lines.push(formatBarisStruk("BAYAR", formatRupiah(trx.bayar)));
    lines.push(formatBarisStruk("KEMBALI", formatRupiah(trx.kembali)));
    lines.push(garis);
    lines.push("Terima kasih sudah nongs!");
    lines.push("SSID : Warkovan");
    lines.push("Pass : Kopinyasatu");
    lines.push("");
    lines.push("");
    lines.push("");
    return lines.join("\n");
}

function buildEscPosBase64(trx) {
    const ESC = "\x1B";
    const GS = "\x1D";
    const garis = "--------------------------------\n";
    let cmd = "";
    cmd += ESC + "@";
    cmd += ESC + "a\x01";
    cmd += GS + "!\x11" + "WARKOVAN\n";
    cmd += GS + "!\x00" + "ngopi, ngemil, ngobrol!\n";
    cmd += "Jl. KH. Wahid Hasyim No.20\n";
    cmd += "Cipadu Jaya, Kota Tangerang\n";
    cmd += garis;
    cmd += ESC + "a\x00";
    cmd += "No   : " + trx.id + "\n";
    cmd += "Tgl  : " + trx.tanggal + "\n";
    cmd += "Cust : " + trx.customer + "\n";
    cmd += "Bayar: " + trx.metode + "\n";
    cmd += garis;

    trx.items.forEach(item => {
        cmd += item.nama + "\n";
        if (item.note) {
            cmd += " *" + item.note + "\n";
        }
        const qtyHarga = item.qty + " x " + item.harga.toLocaleString("id-ID");
        const subtotal = (item.qty * item.harga).toLocaleString("id-ID");
        cmd += formatBarisStruk(qtyHarga, subtotal) + "\n";
    });

    cmd += garis;
    cmd += ESC + "E\x01";
    cmd += formatBarisStruk("TOTAL", formatRupiah(trx.total)) + "\n";
    cmd += ESC + "E\x00";
    cmd += formatBarisStruk("BAYAR", formatRupiah(trx.bayar)) + "\n";
    cmd += formatBarisStruk("KEMBALI", formatRupiah(trx.kembali)) + "\n";
    cmd += garis;
    cmd += ESC + "a\x01";
    cmd += "Terima kasih sudah nongs!\n";
    cmd += "SSID : Warkovan\n";
    cmd += "Pass : Kopinyasatu\n\n\n\n";

    return btoa(unescape(encodeURIComponent(cmd)));
}

function showReceiptPreview(trx) {
    activeReceiptTrx = trx;
    document.getElementById("rec-id").textContent = trx.id;
    document.getElementById("rec-date").textContent = trx.tanggal;
    document.getElementById("rec-cust").textContent = trx.customer;
    document.getElementById("rec-method").textContent = trx.metode;

    const recItemsEl = document.getElementById("rec-items");
    recItemsEl.innerHTML = trx.items.map(item => `
        <div class="rec-item-block">
            <div class="rec-item-title">${item.nama}</div>
            ${item.note ? `<div class="rec-item-note">*${item.note}</div>` : ""}
            <div class="rec-row">
                <span>${item.qty} x ${item.harga.toLocaleString("id-ID")}</span>
                <span>${(item.qty * item.harga).toLocaleString("id-ID")}</span>
            </div>
        </div>
    `).join("");

    document.getElementById("rec-total").textContent = formatRupiah(trx.total);
    document.getElementById("rec-paid").textContent = formatRupiah(trx.bayar);
    document.getElementById("rec-change").textContent = formatRupiah(trx.kembali);

    receiptModal.classList.add("show");
}

document.getElementById("close-receipt-modal").addEventListener("click", () => {
    receiptModal.classList.remove("show");
});

document.getElementById("btn-print-thermal").addEventListener("click", () => {
    if (!activeReceiptTrx) return;
    const base64Data = buildEscPosBase64(activeReceiptTrx);
    window.location.href = "rawbt:base64," + base64Data;
});

document.getElementById("btn-copy-receipt").addEventListener("click", () => {
    if (!activeReceiptTrx) return;
    const teks = buildThermalText(activeReceiptTrx);
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(() => {
            alert("Teks struk berhasil dicopy!");
        });
    } else {
        const ta = document.createElement("textarea");
        ta.value = teks;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        alert("Teks struk berhasil dicopy!");
    }
});

btnCheckout.addEventListener("click", () => {
    const total = getTotalTagihan();
    if (total === 0) return;

    const bayar = paymentMethod === "QRIS" ? total : (Number(cashInput.value) || total);
    const kembali = bayar - total;
    const now = new Date();
    const waktuStr = now.toLocaleDateString("id-ID") + " " + now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

    const newTrx = {
        id: "WKV-" + String(Date.now()).slice(-6),
        tanggal: waktuStr,
        customer: customerNameInput.value.trim() || "Umum",
        metode: paymentMethod,
        items: JSON.parse(JSON.stringify(cart)),
        total: total,
        bayar: bayar,
        kembali: kembali
    };

    transactions.unshift(newTrx);
    localStorage.setItem("warkovan_pos_history", JSON.stringify(transactions));

    closeMobileCart();
    showReceiptPreview(newTrx);

    cart = [];
    cashInput.value = "";
    customerNameInput.value = "";
    renderCart();
});

const historyModal = document.getElementById("history-modal");
const historyList = document.getElementById("history-list");

function renderHistory() {
    const totalOmzet = transactions.reduce((sum, t) => sum + t.total, 0);
    document.getElementById("rekap-omzet").textContent = formatRupiah(totalOmzet);
    document.getElementById("rekap-count").textContent = transactions.length + " Struk";

    if (transactions.length === 0) {
        historyList.innerHTML = `<div class="empty-cart">Belum ada transaksi tercatat</div>`;
        return;
    }

    historyList.innerHTML = transactions.map((trx, idx) => `
        <div class="history-item">
            <div class="history-info">
                <h4>${trx.id} • ${trx.customer} (${trx.metode})</h4>
                <p>${trx.tanggal} • Total: <strong>${formatRupiah(trx.total)}</strong></p>
            </div>
            <button class="btn-reprint" data-index="${idx}">🖨️ Struk</button>
        </div>
    `).join("");

    document.querySelectorAll(".btn-reprint").forEach(btn => {
        btn.addEventListener("click", () => {
            historyModal.classList.remove("show");
            showReceiptPreview(transactions[Number(btn.dataset.index)]);
        });
    });
}

document.getElementById("btn-riwayat").addEventListener("click", () => {
    renderHistory();
    historyModal.classList.add("show");
});

document.getElementById("close-modal").addEventListener("click", () => {
    historyModal.classList.remove("show");
});

document.getElementById("btn-clear-history").addEventListener("click", () => {
    if (confirm("Yakin mau hapus semua riwayat transaksi?")) {
        transactions = [];
        localStorage.removeItem("warkovan_pos_history");
        renderHistory();
    }
});

renderMenu();
renderCart();