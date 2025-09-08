import { initBurger } from "./burger.js"
import { renderGiftCards } from "./card.js"
import { createModal } from "./modal.js"
import { initTimer } from "./timer.js"
import { initSlider } from "./slider.js"

document.addEventListener('DOMContentLoaded', () => {
  initBurger();
	renderGiftCards();
	initTimer();
	createModal();
	initSlider();
});