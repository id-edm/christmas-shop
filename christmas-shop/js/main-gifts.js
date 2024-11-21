import { initBurger } from "./burger.js"
import { initCard } from "./card.js"
import { scrollTopBtn } from "./scroll-top-btn.js"

document.addEventListener('DOMContentLoaded', () => {
  initBurger();
	initCard();
	scrollTopBtn();
});