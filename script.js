function showLogin() {
  document.getElementById("loginModal").style.display = "block";
}

function showSignup() {
  document.getElementById("signupModal").style.display = "block";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(event) {
  let loginModal = document.getElementById("loginModal");
  let signupModal = document.getElementById("signupModal");
  if (event.target == loginModal) loginModal.style.display = "none";
  if (event.target == signupModal) signupModal.style.display = "none";
}

function addToCart(name, price, image, details) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price, image, details });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");



  // compute total
  let total = parseFloat(localStorage.getItem("total")) || 0;
  total += price;

  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("total", total);

  window.location.href = "cart.html";
}


function goToCheckout() {
  // Diretso sa checkout screen
  window.location.href = "checkout.html";
}
