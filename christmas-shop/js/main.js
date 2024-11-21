import { initBurger } from "./burger.js"
import { initCard } from "./card.js"
import { initTimer } from "./timer.js"
import { initSlider } from "./slider.js"

document.addEventListener('DOMContentLoaded', () => {
  initBurger();
	initCard();
	initTimer();
	initSlider();
});