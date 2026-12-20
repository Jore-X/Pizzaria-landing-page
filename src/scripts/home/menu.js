// FUNÇÃO QUE CARREGA 0 JSON
async function load_data() {
  try {
    const response = await fetch("../../../data.json");
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Erro ao carregar json: ", error);
    return;
  }
}
// _______________

export async function load_cards() {
  const data = await load_data();

  const container = document.getElementById("pizzas");

  const template_card_menu = document.getElementById("pizza_card_main");

  const fragment_card = document.createDocumentFragment();

  console.log(data);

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
    clone.querySelector(".add-cart-btn").dataset.pizzaId = pizza.id;

    fragment_card.appendChild(clone);
  });

  container.appendChild(fragment_card);
}
