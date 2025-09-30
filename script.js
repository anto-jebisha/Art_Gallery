// Art database
const artworks = [
  { name: "Butterfly Bloom", price: 500, img: "./Images/P0.jpeg", desc: "A graceful butterfly on a blooming flower." },
  { name: "Light of Freedom", price: 650, img: "./Images/P-7.jpeg", desc: "Golden butterflies escaping into the night." },
  { name: "Wings of Color", price: 700, img: "./Images/P-8.jpeg", desc: "A vibrant hummingbird in flight." },
  { name: "Nature Bliss", price: 550, img: "./Images/P-9.jpeg", desc: "A girl lost in music and imagination." },
  { name: "Moonlight Wings", price: 600, img: "./Images/P_6.jpeg", desc: "A blue butterfly resting on a crescent moon." },
  { name: "Serene Beauty", price: 480, img: "./Images/P00.jpeg", desc: "A peaceful sketch of a girl with closed eyes." },
  { name: "Rhythm Sketch", price: 520, img: "./Images/P5.jpeg", desc: "Headphones symbolizing love for music." },
  { name: "Anime Charm", price: 750, img: "./Images/P6.jpeg", desc: "A colorful anime-style character with pink hair." },
  { name: "Cup of Creativity", price: 400, img: "./Images/P60.jpeg", desc: "A colorful cup overflowing with imagination." },
  { name: "Butterfly Flight", price: 620, img: "./Images/P7.jpeg", desc: "A group of butterflies in vibrant shades." },
  { name: "Guardian Dragon", price: 900, img: "./Images/P70.jpeg", desc: "A powerful dragon guarding ancient books." },
  { name: "Dreamer’s World", price: 550, img: "./Images/P8.jpeg", desc: "A sketch of a girl lost in thought within a sphere." },
  { name: "Forest Friends", price: 500, img: "./Images/P80.jpeg", desc: "A cute sketch of a deer and rabbit." },
  { name: "Fiery Dragon", price: 950, img: "./Images/P9.jpeg", desc: "A majestic dragon rising from the waves." },
  { name: "Bunny Love", price: 450, img: "./Images/P90.jpeg", desc: "Two rabbits drawn together in harmony." },
  { name: "Elegant Gown", price: 700, img: "./Images/P_5.jpeg", desc: "A stylish dress design in sketch form." }
];

// Add to cart
function addToCart(item, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ item, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(item + " added to cart!");
}

// Show cart
if (document.getElementById("cartItems")) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cartItems");
  let totalBox = document.getElementById("cartTotal");

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    totalBox.innerHTML = "";
  } else {
    let total = 0;
    container.innerHTML = cart.map((c, index) => {
      let art = artworks.find(a => a.name === c.item);
      total += c.price;
      return `
        <div class="art-card">
          <img src="${art.img}" alt="${art.name}">
          <h3>${art.name}</h3>
          <p>${art.desc}</p>
          <p class="price">₹${art.price}</p>
          <button onclick="removeFromCart(${index})">Remove</button>
        </div>
      `;
    }).join("");
    totalBox.innerHTML = "Total: ₹" + total;
  }
}

// Remove from cart
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

// Checkout
function checkout() {
  document.getElementById("orderForm").style.display = "block";
}

// Place order
function placeOrder() {
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  if (!name || !phone || !address) {
    alert("Please fill all details!");
    return;
  }

  localStorage.removeItem("cart"); // clear
  window.location.href = "order.html";
}

// Search
function searchArt() {
  let query = document.getElementById("searchInput").value.toLowerCase();
  let results = document.getElementById("searchResults");

  let found = artworks.filter(a => a.name.toLowerCase().includes(query) || a.desc.toLowerCase().includes(query));

  if (found.length > 0) {
    results.innerHTML = found.map(a => `
      <div class="art-card">
        <img src="${a.img}" alt="${a.name}">
        <h3>${a.name}</h3>
        <p>${a.desc}</p>
        <p class="price">₹${a.price}</p>
        <button onclick="addToCart('${a.name}', ${a.price})">Add to Cart</button>
      </div>
    `).join("");
  } else {
    results.innerHTML = "<p>No art found.</p>";
  }
}
