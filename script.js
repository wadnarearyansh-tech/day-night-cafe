
function toggleMenu() {
  document.getElementById("nav").classList.toggle("active");
}

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("active");
  });
});

// ENTER THE CAFE'S REAL WHATSAPP NUMBER
const cafeNumber = "919370325174";

// Shopping cart
let cart = [];

// Add products to cart
document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    if (!name || !Number.isFinite(price) || price <= 0) return;

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();

    button.textContent = "✓ Added!";
    setTimeout(() => {
      button.textContent = "+ Add to Cart";
    }, 1000);
  });
});

// Update cart display
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    const div = document.createElement("div");
    div.className = "cart-item";

    const details = document.createElement("div");
    const title = document.createElement("h4");
    const price = document.createElement("p");

    title.textContent = item.name;
    price.textContent = `₹${item.price * item.quantity}`;

    details.append(title, price);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.setAttribute("aria-label", "Decrease quantity");

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.setAttribute("aria-label", "Increase quantity");

    minus.addEventListener("click", () => changeQuantity(index, -1));
    plus.addEventListener("click", () => changeQuantity(index, 1));

    controls.append(minus, quantity, plus);
    div.append(details, controls);
    cartItems.appendChild(div);
  });

  cartTotal.textContent = `₹${total}`;
}

// Change quantity
function changeQuantity(index, change) {
  if (!cart[index]) return;

  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

// Place order through WhatsApp
document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Please add some items to your cart first!");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const orderType = document.getElementById("orderType").value;
  const address = document.getElementById("customerAddress").value.trim();
  const notes = document.getElementById("orderNotes").value.trim();

  if (!/^[6-9]\d{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  if (!/^[a-zA-Z\s.'-]{2,60}$/.test(name)) {
    alert("Please enter a valid name.");
    return;
  }

  if (orderType === "Delivery" && address.length < 5) {
    alert("Please enter your complete delivery address.");
    return;
  }

  if (!/^91\d{10}$/.test(cafeNumber)) {
    alert("Please configure the cafe's real WhatsApp number in script.js.");
    return;
  }

  let total = 0;

  let message = `*NEW ORDER - DAY NIGHT CAFE*\n\n`;
  message += `*Customer:* ${name}\n`;
  message += `*Phone:* ${phone}\n`;
  message += `*Order Type:* ${orderType}\n`;

  if (orderType === "Delivery") {
    message += `*Address:* ${address}\n`;
  }

  message += `\n*ORDER DETAILS*\n`;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    message += `\n${item.name}\n`;
    message += `${item.quantity} x ₹${item.price} = ₹${subtotal}\n`;
  });

  message += `\n*TOTAL: ₹${total}*\n`;

  if (notes) {
    message += `\n*Special Instructions:* ${notes}\n`;
  }

  message += `\nPlease confirm my order. Thank you!`;
const deliveryLocation =
    document.getElementById("customerLocation").value;

message += deliveryLocation
    ? `\nDelivery Location: ${deliveryLocation}`
    : "\nDelivery Location: Not shared";
  const whatsappURL =
    `https://wa.me/${cafeNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
});

// Initial cart display
updateCart();

// Get customer's current delivery location


document.getElementById("getLocationBtn").addEventListener("click", function () {

    const status = document.getElementById("locationStatus");
    const map = document.getElementById("deliveryMap");
    const locationInput = document.getElementById("customerLocation");
    const mapLink = document.getElementById("mapLocationLink");

    status.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
        function (position) {

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            const locationURL = `https://www.google.com/maps?q=${lat},${lng}`;

            map.src = `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

            locationInput.value = locationURL;
            mapLink.href = locationURL;
            mapLink.style.display = "inline-block";

            status.textContent = "Location selected successfully!";
        },
        function () {
            status.textContent = "Please allow location permission.";
        }
    );
});
