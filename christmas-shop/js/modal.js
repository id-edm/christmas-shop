import { renderedCards, categoryData } from "./card.js"

const V = document.body

function createModal(data = renderedCards) {
	if (!data || !data.category) {
		return null
	}

	const modal = document.createElement("div")
	modal.classList.add("modal")
	const article = document.createElement("article")
	article.classList.add("modal__content")
	const category = categoryData[data.category]

	modal.addEventListener("click", (event) => {
		if (event.target === modal) {
			modal.remove();
			toggleScrollStop(false);
		}
	});

	const modalCardImage = document.createElement("div")
	modalCardImage.classList.add("modal__card-image")

	const image = document.createElement("img")
	image.classList.add("modal__image")
	image.src = category.image
	image.alt = data.name
	modalCardImage.appendChild(image)

	const modalDescription = document.createElement("div")
	modalDescription.classList.add("modal__description")

	const modalText = document.createElement("div")
	modalText.classList.add("modal__text")

	const categoryParagraph = document.createElement("p")
	categoryParagraph.classList.add("modal__content-category")
	categoryParagraph.textContent = data.category
	categoryParagraph.style.color = category.color

	const title = document.createElement("h3")
	title.classList.add("modal__content-title")
	title.textContent = data.name

	const description = document.createElement("p")
	description.classList.add("modal__content-descriptions")
	description.textContent = data.description
	modalText.append(categoryParagraph, title, description)

	const superpowers = document.createElement("div")
	superpowers.classList.add("modal__superpowers")

	const superpowersTitle = document.createElement("h3")
	superpowersTitle.classList.add("modal__superpowers-title")
	superpowersTitle.textContent = "Adds superpowers to:"

	const superpowersTable = document.createElement("div")
	superpowersTable.classList.add("modal__superpowers-table", "reset-list")

	Object.entries(data.superpowers).forEach(([key, value]) => {
		const superpowerItem = document.createElement("div")
		superpowerItem.classList.add("superpower__item")

		const blockTitle = document.createElement("div")
		blockTitle.classList.add("superpower__left")

		const superpowerName = document.createElement("div")
		superpowerName.classList.add("superpower__name")
		superpowerName.textContent = key.charAt(0).toUpperCase() + key.slice(1)
		blockTitle.appendChild(superpowerName)

		superpowerItem.appendChild(blockTitle)

		const blockPointsSnowflake = document.createElement("div")
		blockPointsSnowflake.classList.add("superpower__right")

		const pointsValue = document.createElement("span")
		pointsValue.classList.add("superpower__points")
		pointsValue.textContent = value
		blockPointsSnowflake.appendChild(pointsValue)

		const snowflakes = document.createElement("div")
		snowflakes.classList.add("superpower__snowflake")

		const maxSnowflakes = 5
		const activeSnowflakes = Math.round(
			(parseInt(value.replace("+", ""), 10) / 500) * maxSnowflakes
		)

		for (let i = 0; i < maxSnowflakes; i++) {
			const maxSnowflakes = document.createElement("span")
			maxSnowflakes.classList.add("snowflake")
			if (i < activeSnowflakes) {
				maxSnowflakes.classList.add("snowflake--active")
			}
			snowflakes.appendChild(maxSnowflakes)
		}

		blockPointsSnowflake.appendChild(snowflakes)
		superpowerItem.appendChild(blockPointsSnowflake)
		superpowersTable.appendChild(superpowerItem)
	})

	superpowers.append(superpowersTitle, superpowersTable)
	modalDescription.append(modalText, superpowers)
	article.append(modalCardImage, modalDescription)
	modal.append(article)

	const closeButton = document.createElement("button")
	closeButton.classList.add("modal__close-btn", "btn-reset")

	const closeLeftLine = document.createElement("div")
	closeLeftLine.classList.add("close__line", "modal__close-left")
	const closeRightLine = document.createElement("div")
	closeRightLine.classList.add("close__line", "modal__close-right")

	closeButton.append(closeLeftLine, closeRightLine)
	article.append(closeButton)

	closeButton.addEventListener("click", () => {
		modal.classList.toggle("modal--hidden")
		if (modal) modal.remove();
		toggleScrollStop(false);
	})

	const giftsCardInner = document.querySelector(".gifts__card-inner")
	giftsCardInner.appendChild(modal)
	toggleScrollStop(true);
}

function toggleScrollStop(state) {
    if (state) {
        document.body.classList.add("scroll--stop");
    } else {
        document.body.classList.remove("scroll--stop");
    }
}

const btnCards = document.querySelectorAll(".gifts__card")
btnCards.forEach(btnCard => {
	btnCard.addEventListener("click", () => {
		createModal(data)
	})
})

export { createModal }
