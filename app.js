const menuItems = [
  {
    id: 1,
    name: "Es Kopi Susu Senja",
    category: "espresso",
    price: "Rp 25.000",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=600&q=80",
    desc: "Perpaduan espresso Arabika, susu segar, dan gula aren organik."
  },
  {
    id: 2,
    name: "Cappuccino Klasik",
    category: "espresso",
    price: "Rp 20.000",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=600&q=80",
    desc: "Espresso seimbang dengan steamed milk dan foam lembut."
  },
  {
    id: 3,
    name: "V60 Gayo Wine",
    category: "manual",
    price: "Rp 30.000",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
    desc: "Seduhan manual V60 dengan aroma buah-buahan yang cerah dan clean."
  },
  {
    id: 4,
    name: "Japanese Iced Coffee",
    category: "manual",
    price: "Rp 35.000",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
    desc: "Manual brew dingin yang menyegarkan dengan karakter rasa floral."
  },
  {
    id: 5,
    name: "Matcha Latte Premium",
    category: "non-kopi",
    price: "Rp 28.000",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80",
    desc: "Bubuk matcha Jepang autentik dengan susu creamy."
  },
  {
    id: 6,
    name: "Dark Chocolate Signature",
    category: "non-kopi",
    price: "Rp 30.000",
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=600&q=80",
    desc: "Cokelat hitam pekat yang hangat atau dingin, cocok untuk semua suasana."
  },
  {
    id: 7,
    name: "Black Coffee Original",
    category: "manual",
    price: "Rp 20.000",
    image: "foto kopi.jpg",
    desc: "Kopi hitam pekat yang hangat atau panas, cocok untuk semua suasana di pagi hari."
  },
  {
    id: 8,
    name: "Red Velvet Latte",
    category: "non-kopi",
    price: "Rp 28.000",
    image: "redvelvet.jpg",
    desc: "Cuaca panas enaknya ditemani yang merah merona dan menyegarkan."
  },

];

const waNumber = "6281234567890";
const menuGrid = document.getElementById("menu-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderMenu(filter = "all") {
  menuGrid.innerHTML = "";
  const filtered = filter === "all" ? menuItems : menuItems.filter(item => item.category === filter);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "bg-white/90 backdrop-blur rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-amber-100 transition duration-300 transform hover:-translate-y-1.5 flex flex-col animate-fadeUp";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-full h-48 object-cover" />
      <div class="p-5 flex flex-col flex-grow">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-semibold uppercase tracking-wider text-roast bg-mochaSoft px-2.5 py-0.5 rounded-full">${item.category}</span>
          <span class="text-caramel font-extrabold text-base">${item.price}</span>
        </div>
        <h4 class="text-lg font-bold text-espresso mb-1">${item.name}</h4>
        <p class="text-roast/75 text-sm leading-relaxed mb-4 flex-grow">${item.desc}</p>
        <a href="https://wa.me/${waNumber}?text=${encodeURIComponent("Halo Kopi Senja, saya ingin memesan " + item.name + " (" + item.price + ").")}" target="_blank" class="block w-full text-center bg-espresso hover:bg-roast text-cream font-semibold py-2.5 rounded-xl text-sm transition">
          Pesan via WhatsApp
        </a>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => {
      b.classList.remove("bg-espresso", "text-cream");
      b.classList.add("bg-white/80", "text-espresso");
    });
    btn.classList.remove("bg-white/80", "text-espresso");
    btn.classList.add("bg-espresso", "text-cream");
    renderMenu(btn.dataset.category);
  });
});

renderMenu();
