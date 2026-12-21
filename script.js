import "./src/scripts/cart/cart.js";
import "./src/scripts/jquerry.js";
//
import { load_cards } from "./src/scripts/home/menu.js";
import { start_animations } from "./src/scripts/reveal.js";

// _______________________________________________
// CARREGA O JSON
let data = null;
//
try {
  const response = await fetch("./data.json");
  data = await response.json();
  //
} catch (error) {
  console.log("Erro ao carregar json: ", error);
}
//
export { data };
// _______________________________________________

await load_cards();
start_animations();
