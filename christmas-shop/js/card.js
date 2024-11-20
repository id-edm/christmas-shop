function initCard() {
	document.querySelectorAll(".gifts__card").forEach(card => {
		const color = card.dataset.color;
		const category = card.querySelector(".gifts__content-category");
		category.style.color = color;
	})
};

export { initCard };
