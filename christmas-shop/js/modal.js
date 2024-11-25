import { renderedCards } from "./card.js"

const categoryData = {
	"For Work": {
		color: "#4361ff",
		image: "/img/gift-for-work.png",
	},
	"For Health": {
		color: "#06a44f",
		image: "/img/gift-for-health.png",
	},
	"For Harmony": {
		color: "#ff43f7",
		image: "/img/gift-for-harmony.png",
	},
}

function createModal(data = renderedCards) {
	console.log("Function createModal called with data:", data)
	if (!data || !data.category) {
		return null
	}

	const modal = document.createElement("div")
	modal.classList.add("modal")
	const article = document.createElement("article")
	article.classList.add("modal__content")
	const categoryName = categoryData[data.category]

	const modalCardImage = document.createElement("div")
	modalCardImage.classList.add("modal__card-image")

	const image = document.createElement("img")
	image.classList.add("modal__image")
	image.src = categoryName.image
	image.alt = data.name
	modalCardImage.appendChild(image)

	const modalDescription = document.createElement("div")
	modalDescription.classList.add("modal__description")

	const modalText = document.createElement("div")
	modalText.classList.add("modal__text")

	const categoryParagraph = document.createElement("p")
	categoryParagraph.classList.add("modal__content-category")
	categoryParagraph.textContent = data.category
	categoryParagraph.style.color = categoryName.color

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

	const superpowersList = document.createElement("ul")
	superpowersList.classList.add("modal__superpowers-list", "reset-list")

	superpowers.append(superpowersTitle, superpowersList)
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
		modal.classList.add("modal--hidden")
    modal.remove();
	})

	const giftsCardInner = document.querySelector(".gifts__card-inner");
  giftsCardInner.appendChild(modal);
}

const btnCards = document.querySelectorAll(".gifts__card");
btnCards.forEach(btnCard => {
  btnCard.addEventListener("click", () => {
    const data = btnCard.dataset; 
    createModal(data); 
  });
});

export { createModal }
