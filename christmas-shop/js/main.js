document.querySelectorAll(".gifts__card").forEach(card => {
	const color = card.id
	const сategory = card.querySelector(".gifts__content-сategory")
	сategory.style.color = color
})
