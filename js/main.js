// import { Home } from "./Home.js";

// new Home();


import { Ui } from "./ui.module.js";
import { Details } from "./details.module.js";
import { Home } from "./home.module.js";  // لو عندك ملف خاص بعرض الألعاب

const ui = new Ui();
const details = new Details(ui);
const home = new Home(ui);  // ده اللي بيجيب الألعاب

// ربط الكروت بالـ Details
document.getElementById("gameData").addEventListener("click", (e) => {
  const card = e.target.closest(".game-card");
  if (card) {
    const gameId = card.dataset.id;
    details.getDetails(gameId);
  }
});
