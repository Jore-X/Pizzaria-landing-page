// IMPORTA O JSON
import { data } from "../../../script.js";
// _______________
import { add_to_cart } from "../cart/cart.js";
// _______________

// RENDERIZA OS CARDS
export function load_cards() {
  //
  const container_menu = document.getElementById("pizzas");

  const template_card_menu = document.getElementById("pizza_card_main");

  const fragment_card = document.createDocumentFragment();
  //

  data.forEach((pizza) => {
    const clone = template_card_menu.content.cloneNode(true);

    clone.querySelector(".pizza-img").src = pizza.image;
    //
    clone.querySelector(".pizza-title").textContent = pizza.title;
    //
    clone.querySelector(".pizza-description").textContent = pizza.description;
    //
    clone.querySelector(".pizza-tag > span").textContent = pizza.tag;
    //
    clone.querySelector(".pizza").dataset.price = pizza.price;
    clone.querySelector(".pizza-price > h4").textContent = pizza.priceFormatted;
    //

    const btn_cart = clone.querySelector(".add-cart-btn");
    btn_cart.dataset.pizzaId = pizza.id;

    btn_cart.addEventListener("click", function (event) {
      const id = event.currentTarget.dataset.pizzaId;
      add_to_cart(id);
    });
    //

    fragment_card.appendChild(clone);
  });

  container_menu.appendChild(fragment_card);
}
