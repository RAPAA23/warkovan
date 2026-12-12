const dataMenuWarkovan = [
    {
        judul: "Kopi Sachet (ICE)",
        kategori: "kopi",
        emoji: "🧊",
        label: "Dingin",
        items: [
            { nama: "Good-day Freeze", harga: "Rp 9.000" },
            { nama: "Good-day Cappucino", harga: "Rp 9.000" },
            { nama: "ABC Klepon", harga: "Rp 9.000" },
            { nama: "Luwak White Coffe", harga: "Rp 8.000" },
            { nama: "Good-Day Latte", harga: "Rp 8.000" },
            { nama: "Nescaffe", harga: "Rp 8.000" },
            { nama: "Kopi Liong", harga: "Rp 7.000" },
            { nama: "Kapal Api Mix", harga: "Rp 7.000" },
            { nama: "Kapal Api Classic", harga: "Rp 5.000" }
        ]
    },
    {
        judul: "Kopi Sachet (HOT)",
        kategori: "kopi",
        emoji: "🔥",
        label: "Panas",
        items: [
            { nama: "Good-day Freeze", harga: "Rp 7.000" },
            { nama: "Good-day Cappucino", harga: "Rp 7.000" },
            { nama: "ABC Klepon", harga: "Rp 7.000" },
            { nama: "Luwak White Coffe", harga: "Rp 6.000" },
            { nama: "Good-Day Latte", harga: "Rp 6.000" },
            { nama: "Nescaffe", harga: "Rp 6.000" },
            { nama: "Kopi Liong", harga: "Rp 5.000" },
            { nama: "Kapal Api Mix", harga: "Rp 5.000" },
            { nama: "Kapal Api Classic", harga: "Rp 4.000" }
        ]
    },
    {
        judul: "Non-Coffee (ICE)",
        kategori: "non-coffee",
        emoji: "🧊",
        label: "Dingin",
        items: [
            { nama: "Max Tea Tarik", harga: "Rp 9.000" },
            { nama: "Milo / Ovaltine", harga: "Rp 8.000" },
            { nama: "Energen", harga: "Rp 8.000" },
            { nama: "Drink Beng-Beng", harga: "Rp 8.000" },
            { nama: "Anget Sari / Jahe Merah", harga: "Rp 7.000" },
            { nama: "Nutrisari", catatan: "All Variant", harga: "Rp 7.000" },
            { nama: "Teh (Tawar / Manis)", harga: "Rp 4.000 - 5.000" }
        ]
    },
    {
        judul: "Non-Coffee (HOT)",
        kategori: "non-coffee",
        emoji: "🔥",
        label: "Panas",
        items: [
            { nama: "Max Tea Tarik", harga: "Rp 7.000" },
            { nama: "Milo / Ovaltine", harga: "Rp 6.000" },
            { nama: "Energen", harga: "Rp 6.000" },
            { nama: "Drink Beng-Beng", harga: "Rp 6.000" },
            { nama: "Anget Sari / Jahe Merah", harga: "Rp 5.000" },
            { nama: "Nutrisari", catatan: "All Variant", harga: "Rp 5.000" },
            { nama: "Teh (Tawar / Manis)", harga: "Rp 3.000 - 4.000" }
        ]
    },
    {
        judul: "Snack & Cemilan",
        kategori: "snack",
        emoji: "🍟",
        label: "Ngemil",
        items: [
            { nama: "Mix Platter", catatan: "Kentang - Sosis - Nugget", harga: "Rp 20.000" },
            { nama: "Sistagor", harga: "Rp 15.000" },
            { nama: "Rot-Bar 3 Rasa", catatan: "Chocolate - Keju - Strawberry", harga: "Rp 15.000" },
            { nama: "Peyek", harga: "Rp 15.000" },
            { nama: "French Fries", harga: "Rp 13.000" },
            { nama: "Rot-Bar 2 Rasa", harga: "Rp 12.000" },
            { nama: "Rot-Bar 1 Rasa", harga: "Rp 10.000" },
            { nama: "Piscok", harga: "Rp 10.000" },
            { nama: "Otak-otak", harga: "Rp 10.000" },
            { nama: "Bawang Goreng", harga: "Rp 10.000" },
            { nama: "Cireng", harga: "Rp 8.000" },
            { nama: "Kacang", harga: "Rp 8.000" },
            { nama: "Kripik", harga: "Rp 7.000" },
            { nama: "Kacang Garuda", harga: "Rp 3.000" },
            { nama: "Sukro", harga: "Rp 2.000" }
        ]
    },
    {
        judul: "Main Course",
        kategori: "main",
        emoji: "🍜",
        label: "Makanan Berat",
        items: [
            { nama: "Nasi Karage", harga: "Rp 20.000" },
            { nama: "Indomie Double", harga: "Rp 18.000" },
            { nama: "Indomie Goreng / Kuah", harga: "Rp 10.000" },
            { nama: "Nasi Telur Dadar / Ceplok", harga: "Rp 10.000" }
        ]
    },
    {
        judul: "Tambahan Topping",
        kategori: "main",
        emoji: "🍳",
        label: "Extra",
        items: [
            { nama: "Corned Beef", harga: "Rp 5.000" },
            { nama: "Egg (Telur)", harga: "Rp 4.000" },
            { nama: "Sausage (Sosis)", harga: "Rp 3.000" },
            { nama: "Cheese (Keju)", harga: "Rp 3.000" }
        ]
    }
];

const menuContainer = document.getElementById('menu-container');
const tabBtns = document.querySelectorAll('.tab-btn');

function tampilkanMenu(kategori) {
    menuContainer.innerHTML = '';

    const hasilFilter = kategori === 'all'
        ? dataMenuWarkovan
        : dataMenuWarkovan.filter(grup => grup.kategori === kategori);

    hasilFilter.forEach(grup => {
        const card = document.createElement('div');
        card.className = 'menu-group-card';

        const listHTML = grup.items.map(item => `
            <li class="menu-row">
                <div>
                    <span class="item-name">${item.nama}</span>
                    ${item.catatan ? `<span class="item-note">${item.catatan}</span>` : ''}
                </div>
                <span class="item-price">${item.harga}</span>
            </li>
        `).join('');

        card.innerHTML = `
            <div class="menu-group-header">
                <h3>${grup.judul}</h3>
                <span class="badge-suhu"><span class="emoji-ip">${grup.emoji}</span> ${grup.label}</span>
            </div>
            <ul class="menu-list">
                ${listHTML}
            </ul>
        `;

        menuContainer.appendChild(card);
    });
}

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        tampilkanMenu(btn.getAttribute('data-filter'));
    });
});

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

tampilkanMenu('all');