const overlay = document.getElementById("overlay_blur");

const close_cart_btn = document.getElementById("close_aside_btn");
const open_cart_btn = document.getElementById("cart_btn");

const cart_aside = document.querySelector(".cart-aside");

open_cart_btn.addEventListener("click", () => {
  cart_aside.classList.add("active");
  overlay.classList.add("active");
});

close_cart_btn.addEventListener("click", () => {
  cart_aside.classList.remove("active");
  overlay.classList.remove("active");
});
overlay.addEventListener("click", () => {
  cart_aside.classList.remove("active");
  overlay.classList.remove("active");
});
