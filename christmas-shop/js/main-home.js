import { initBurger } from "./burger.js"
import { renderGiftCards } from "./card.js"
import { initTimer } from "./timer.js"
import { initSlider } from "./slider.js"
import {initModal} from "./modal.js"

document.addEventListener('DOMContentLoaded', () => {
  initBurger();
	renderGiftCards();
	initTimer();
	initModal();
	initSlider();
});