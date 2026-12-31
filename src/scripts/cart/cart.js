// IMPORTA O JSON
import { data } from "../../../script.js";
//
//
let cart_items = JSON.parse(localStorage.getItem("cart_items")) || [];

function save_cart() {
  localStorage.setItem("cart_items", JSON.stringify(cart_items));
}
//

// FUNÇÕES DE ABRIR E FECHAR O CARRINHO
const cart_aside = document.querySelector(".cart-aside");
//
const open_cart_btn = document.getElementById("cart_btn");
const close_cart_btn = document.getElementById("close_aside_btn");
//
const overlay = document.getElementById("overlay_blur");
//
open_cart_btn.addEventListener("click", () => {
  cart_aside.classList.add("active");
  overlay.classList.add("active");
});
//
close_cart_btn.addEventListener("click", () => {
  cart_aside.classList.remove("active");
  overlay.classList.remove("active");
});
//
overlay.addEventListener("click", () => {
  cart_aside.classList.remove("active");
  overlay.classList.remove("active");
});
// _________________________

export function add_to_cart(id) {
  id = Number(id);
  //
  const already_exists = cart_items.some((item) => item.pizza.id === id);
  //

  if (already_exists) {
    //
    const item = cart_items.find((item) => item.pizza.id);
    item.quantity++;
    save_cart();
    //
  } else if (!already_exists) {
    //
    const item = data.find((pizza) => pizza.id === id);
    cart_items.push({ pizza: item, quantity: 1 });
    save_cart();
    //
  } else {
    //
    console.log("Erro ao adicionar ao carrinho");
  }
  //
  cart_cards_render();
}

// _______________________________________________
// PARA SOMAR E FORMATAR O PREÇO DE ACORDO COM A MODIFICAÇÃO DA QUANTIDADE
function sum_price_format(price, quantity, container) {
  const total_price = price * quantity;
  //
  const priceFormatted = total_price.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  //
  container.textContent = priceFormatted;
}
//
function total_sum(array) {
  let total_temp = 0;
  //
  for (let i = 0; i < array.length; i++) {
    total_temp = total_temp + array[i].pizza.price * array[i].quantity;
  }
  //
  const priceFormatted = total_temp.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  //
  document.querySelector(".total-cart-box > div > span").textContent =
    priceFormatted;
  //
}
// _______________________________________________
// RENDERIZA OS CARDS DO CARRTINHO
export function cart_cards_render() {
  const container_cart = document.querySelector(".cart-cards-box");
  //
  const template_card_cart = document.getElementById("template-card-cart");
  //
  const fragment_cart = document.createDocumentFragment();
  //

  // ______________________________________________________________________
  cart_items.forEach((item) => {
    const clone = template_card_cart.content.cloneNode(true);

    //
    clone.querySelector(".card-img > img").src = item.pizza.image;
    //
    clone.querySelector(".card-title").textContent = item.pizza.title;

    //________
    const price_box = clone.querySelector(".price > span");
    const num_quantity = clone.querySelector(".num-quantity");
    const btn_less = clone.querySelector(".one-less");
    const btn_more = clone.querySelector(".one-more");
    //
    // função do botão de menos(-) dos cards do carrinho
    btn_less.addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
        //
        num_quantity.textContent = item.quantity;
        //
        sum_price_format(item.pizza.price, item.quantity, price_box);
        save_cart();
        total_sum(cart_items);
      }
    });
    //
    // função do botão de mais(+) dos cards do carrinho
    btn_more.addEventListener("click", () => {
      item.quantity++;
      //
      num_quantity.textContent = item.quantity;
      sum_price_format(item.pizza.price, item.quantity, price_box);
      total_sum(cart_items);
    });
    //
    num_quantity.textContent = item.quantity;
    //________
    sum_price_format(item.pizza.price, item.quantity, price_box);
    save_cart();
    total_sum(cart_items);

    //
    //
    const btn_remove_item = clone.querySelector(".trash-card-btn");
    btn_remove_item.dataset.pizzaId = item.pizza.id;
    btn_remove_item.addEventListener("click", function (event) {
      //
      const id = Number(event.currentTarget.dataset.pizzaId);
      //
      cart_items = cart_items.filter((item) => item.pizza.id !== id);
      //
      cart_cards_render();
      total_sum(cart_items);
      save_cart();
    });

    //
    fragment_cart.appendChild(clone);
  });
  // ______________________________________________________________________

  //
  container_cart.replaceChildren(fragment_cart);
  //
}
// Chama para uma primeira renderização
cart_cards_render();
total_sum(cart_items);
// _______________________________________________
// _______________________________________________
const modal_clear_cart = document.getElementById("modal_clear_cart");
// const modal_box = document.querySelector("#modal_clear_cart > .modal-box");

// ____________________
document.querySelector(".clear-cart").addEventListener("click", () => {
  modal_clear_cart.showModal();
  modal_clear_cart.classList.add("active");
  //
  document.querySelector(".cancel-modal").addEventListener("click", () => {
    modal_clear_cart.classList.remove("active");

    setTimeout(() => {
      modal_clear_cart.close();
    }, 300);
  });
  //
  document.querySelector(".confirm-modal").addEventListener("click", () => {
    //
    cart_items = [];
    save_cart();
    //
    cart_cards_render();
    total_sum(cart_items);
    //
    modal_clear_cart.classList.remove("active");

    setTimeout(() => {
      modal_clear_cart.close();
    }, 300);
    //
  });
  //
});
// ____________________
document.querySelector(".finish-cart").addEventListener("click", () => {
  // pegar os itens e quantidade
  cart_items.forEach((produto), () => {
     
  })
  // listar os dados
  // montar a mensagem
  // enviar a mensagem
});
