function buy(name, price) {
  localStorage.setItem("coffee", name);
  localStorage.setItem("price", price);
  location.href = "contact.html";
}

const receipt = document.getElementById("receipt");

if (receipt && localStorage.getItem("coffee")) {
  receipt.hidden = false;
  document.getElementById("coffeeName").textContent =
    "Coffee: " + localStorage.getItem("coffee");
  document.getElementById("coffeePrice").textContent =
    "Total: " + localStorage.getItem("price") + " IQD";
}

function confirmOrder() {
  alert("Order confirmed successfully!");
  localStorage.clear();
  receipt.hidden = true;
}

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you!");
    form.reset();
  });
}