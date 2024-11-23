import { getCardData } from './card.js';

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
};

async function initModal() {
  const arrCard = await getCardData();
  const popupData = arrCard[15];
  createPopup(popupData);
}

function createPopup(popupData) {
  const popup = document.createElement('div');
  popup.classList.add('modal');
  const article = document.createElement('article');
  article.classList.add('modal__content');
	const categoryName = categoryData[popupData.category];

  const popupCardImage = document.createElement('div');
  popupCardImage.classList.add('modal__card-image');
  const image = document.createElement('img');
  image.classList.add('modal__image');
  image.src = categoryName.image;
  image.alt = popupData.name;
  popupCardImage.appendChild(image);

  const popupDescription = document.createElement('div');
  popupDescription.classList.add('modal__description');
  const popupText = document.createElement('div');
  popupText.classList.add('modal__text');
  
  const categoryParagraph = document.createElement('p');
  categoryParagraph.classList.add('modal__content-category');
  categoryParagraph.textContent = popupData.category;
	categoryParagraph.style.color = categoryName.color;
  
  const title = document.createElement('h3');
  title.classList.add('modal__content-title');
  title.textContent = popupData.name;

  const description = document.createElement('p');
  description.classList.add('modal__content-descriptions');
  description.textContent = popupData.description;
  popupText.append(categoryParagraph, title, description);

  const superpowers = document.createElement('div');
  superpowers.classList.add('modal__superpowers');
  
  const superpowersTitle = document.createElement('h3');
  superpowersTitle.classList.add('modal__superpowers-title');
  superpowersTitle.textContent = 'Adds superpowers to:';
  
  const superpowersList = document.createElement('ul');
  superpowersList.classList.add('modal__superpowers-list', 'reset-list');

  superpowers.append(superpowersTitle, superpowersList);
  popupDescription.append(popupText, superpowers);
  article.append(popupCardImage, popupDescription);
	popup.append(article);

	const closeButton = document.createElement('button');
  closeButton.classList.add('modal__close-btn', 'btn-reset');
  const closeLeftLine = document.createElement('div');
  closeLeftLine.classList.add('close__line', 'modal__close-left');
  const closeRightLine = document.createElement('div');
  closeRightLine.classList.add('close__line', 'modal__close-right');
  closeButton.append(closeLeftLine, closeRightLine);
  article.append(closeButton);
	
  closeButton.addEventListener('click', () => {
    popup.classList.add('modal--hidden');
  });
  
  const giftsCardInner = document.querySelector('.gifts__card-inner');
  if (giftsCardInner) {
    giftsCardInner.appendChild(popup);
  }
}


export { initModal };