import { arrGiftsData } from "./arr-gifts.js"
import { createModal } from "./modal.js"

function getRandomCard(arr, size = arr.length) {
	const shuffled = [...arr]
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
	}
	return shuffled.slice(0, size)
}

const categoryData = {
	"For Work": {
		color: "#4361ff",
		image: "../img/gift-for-work.png",
	},
	"For Health": {
		color: "#06a44f",
		image: "../img/gift-for-health.png",
	},
	"For Harmony": {
		color: "#ff43f7",
		image: "../img/gift-for-harmony.png",
	},
}

function createGiftCard(data) {
	const article = document.createElement("article")
	article.classList.add("gifts__card")
	const category = categoryData[data.category]

	const cardImageDiv = document.createElement("div")
	cardImageDiv.classList.add("gifts__card-image")

	const img = document.createElement("img")
	img.classList.add("image")
	img.src = category.image
	img.alt = data.name

	const textDiv = document.createElement("div")
	textDiv.classList.add("gifts__text")

	const categoryParagraph = document.createElement("p")
	categoryParagraph.classList.add("gifts__content-category")
	categoryParagraph.textContent = data.category
	categoryParagraph.style.color = category.color

	const title = document.createElement("h3")
	title.classList.add("gifts__content-title")
	title.textContent = data.name

	cardImageDiv.appendChild(img)
	textDiv.appendChild(categoryParagraph)
	textDiv.appendChild(title)
	article.appendChild(cardImageDiv)
	article.appendChild(textDiv)

	return article
}

let isRendered = false

let renderedCards = []

function renderGiftCards(numberOfCards = arrGiftsData.length) {
	if (isRendered) {
		return
	}

	const randomCards = getRandomCard(arrGiftsData, numberOfCards)

	const giftsContainer = document.querySelector(".gifts__card-inner")
	giftsContainer.innerHTML = ""

	randomCards.forEach(cardData => {
		const giftCard = createGiftCard(cardData)
		giftsContainer.appendChild(giftCard)

		giftCard.addEventListener("click", () => {
			createModal(cardData)
		})
	})

	isRendered = true

	renderedCards = randomCards
	return renderedCards
}

const currentPath = window.location.pathname

if (currentPath.endsWith("home.html")) {
	renderedCards = renderGiftCards(4)
} else if (currentPath.endsWith("gifts.html")) {
	renderedCards = renderGiftCards()
	setupTabsHandler()
}

function renderGiftCardsCategory(selectedCategory) {
	const filteredCards = arrGiftsData.filter(
		card => card.category === selectedCategory
	)
	const randomCards = getRandomCard(filteredCards)
	const giftsContainer = document.querySelector(".gifts__card-inner")
	giftsContainer.innerHTML = ""

	randomCards.forEach(cardData => {
		const giftCard = createGiftCard(cardData)
		giftsContainer.appendChild(giftCard)

		giftCard.addEventListener("click", () => {
			createModal(cardData)
		})
	})
}

function setupTabsHandler() {
	const tabs = document.querySelector(".tabs")
	if (tabs) {
		tabs.addEventListener("change", event => {
			const selectedCategory = event.target.id
			console.log("Selected category:", selectedCategory)

			if (selectedCategory === "all") {
				renderGiftCards()
			} else if (selectedCategory === "for-work") {
				renderGiftCardsCategory("For Work")
			} else if (selectedCategory === "for-health") {
				renderGiftCardsCategory("For Health")
			} else if (selectedCategory === "for-harmony") {
				renderGiftCardsCategory("For Harmony")
			}
		})
	}
}

export { renderGiftCards, renderedCards, categoryData }
