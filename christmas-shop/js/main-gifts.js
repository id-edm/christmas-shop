import { initBurger } from "./burger.js"
import { renderGiftCards } from "./card.js"
import { createModal } from "./modal.js"
import { scrollTopBtn } from "./scroll-top-btn.js"

document.addEventListener("DOMContentLoaded", () => {
	initBurger()
	renderGiftCards()
	createModal();
	scrollTopBtn()
})
