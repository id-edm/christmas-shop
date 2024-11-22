import { initBurger } from "./burger.js"
import { renderAllGiftCards } from "./card.js"
import { scrollTopBtn } from "./scroll-top-btn.js"


document.addEventListener('DOMContentLoaded', () => {
  initBurger();
	renderAllGiftCards();
	scrollTopBtn();
});