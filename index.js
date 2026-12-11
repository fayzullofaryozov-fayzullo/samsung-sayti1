
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

// Tun / kun rejimi
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
});

// Mobil menyu
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Rasm yuklanmasa zaxira ko'rinishi
document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    img.style.display = "none";
    img.parentElement.style.background =
      "linear-gradient(135deg,#dce4f5,#8998bb)";
  });
});

// Qidiruv va kategoriyalar
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category");
const cards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterProducts() {
  const query = searchInput.value.toLowerCase().trim();
  let count = 0;

  cards.forEach(card => {
    const name = card.dataset.name.toLowerCase();

    const matchesName = name.includes(query);
    const matchesCategory =
      selectedCategory === "all" ||
      card.dataset.category === selectedCategory;

    const visible = matchesName && matchesCategory;

    card.style.display = visible ? "" : "none";
    if (visible) count++;
  });

  noResults.hidden = count !== 0;
}

searchInput.addEventListener("input", filterProducts);

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    selectedCategory = button.dataset.category;
    filterProducts();
  });
});

// Savatcha
let cart = [];

const cartPanel = document.getElementById("cartPanel");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalPrice = document.getElementById("totalPrice");

function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";

    const name = document.createElement("span");
    name.textContent =
      `${item.name} × ${item.quantity} ($${item.price * item.quantity})`;

    const remove = document.createElement("button");
    remove.className = "remove-item";
    remove.textContent = "O‘chirish";
    remove.addEventListener("click", () => {
      cart.splice(index, 1);
      updateCart();
    });

    div.append(name, remove);
    cartItems.appendChild(div);
  });

  cartCount.textContent = count;
  totalPrice.textContent = total.toLocaleString("en-US");
}

document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCart();
    cartPanel.classList.add("open");
  });
});

cartBtn.addEventListener("click", () => {
  cartPanel.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("open");
});

document.getElementById("clearCart").addEventListener("click", () => {
  cart = [];
  updateCart();
});

// Mahsulot haqida ma'lumot
const descriptions = {
  "Galaxy S25 Ultra": "Premium Galaxy smartfoni. Kuchli kamera, katta ekran va zamonaviy funksiyalar.",
  "Galaxy Z Fold": "Yig‘iladigan ekranli smartfon. Katta ekran va ko‘p vazifali ishlash imkoniyati.",
  "Galaxy Z Flip": "Ixcham va yig‘iladigan dizayndagi Galaxy smartfoni.",
  "Galaxy A56": "Kundalik foydalanish uchun mo‘ljallangan Galaxy A seriyasi smartfoni.",
  "Galaxy Tab S10": "O‘qish, ijod qilish va ishlash uchun planshet.",
  "Samsung Smart TV": "Uyda yuqori sifatli tasvir va ko‘ngilochar imkoniyatlar.",
  "Galaxy Buds": "Simsiz audio qurilma.",
  "Galaxy Watch": "Aqlli soat va kundalik foydalanish imkoniyatlari."
};

const modal = document.getElementById("productModal");
const modalName = document.getElementById("modalName");
const modalText = document.getElementById("modalText");

document.querySelectorAll(".details").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;

    modalName.textContent = name;
    modalText.textContent = descriptions[name] || "Mahsulot haqida ma'lumot.";

    modal.classList.add("show");
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

// Aloqa formasi
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("contactName").value.trim();

  document.getElementById("contactResult").textContent =
    `Rahmat, ${name}! Xabaringiz demo shaklida qabul qilindi.`;

  event.target.reset();
});

// Escape tugmasi
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    modal.classList.remove("show");
    cartPanel.classList.remove("open");
  }
});

updateCart();
