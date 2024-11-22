function getRandomCard(arr, size) {
  const shuffled = arr.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, size);
}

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

  async function getCardData() {
    const url = "https://raw.githubusercontent.com/rolling-scopes-school/tasks/master/tasks/christmas-shop/gifts.json";
    const response = await fetch(url);
    const arrCard = await response.json();
    console.log(arrCard);
    return arrCard;
  }

  function createGiftCard(data) {
    const article = document.createElement("article");
    article.classList.add("gifts__card");
    const category = categoryData[data.category];
    article.dataset.color = category.color;

    const cardImageDiv = document.createElement("div");
    cardImageDiv.classList.add("gifts__card-image");

    const img = document.createElement("img");
    img.classList.add("image");
    img.src = category.image;
		console.log(category.image);
    img.alt = data.name;

    const textDiv = document.createElement("div");
    textDiv.classList.add("gifts__text");

    const categoryParagraph = document.createElement("p");
    categoryParagraph.classList.add("gifts__content-category");
    categoryParagraph.textContent = data.category;
    categoryParagraph.style.color = category.color;

    const title = document.createElement("h3");
    title.classList.add("gifts__content-title");
    title.textContent = data.name;

    cardImageDiv.appendChild(img);
    textDiv.appendChild(categoryParagraph);
    textDiv.appendChild(title);
    article.appendChild(cardImageDiv);
    article.appendChild(textDiv);

    return article;
  }

  async function renderGiftCards() {
      const arrCard = await getCardData();
      const randomCards = getRandomCard(arrCard, 4);

      const giftsContainer = document.querySelector(".gifts__card-inner");
      giftsContainer.innerHTML = "";

      randomCards.forEach((cardData) => {
        const giftCard = createGiftCard(cardData);
        giftsContainer.appendChild(giftCard);
      });
    }
		
  renderGiftCards();

	async function renderAllGiftCards() {
		const arrCard = await getCardData();
		const randomCards = getRandomCard(arrCard);
	
		const giftsContainer = document.querySelector(".gifts__card-inner");
		giftsContainer.innerHTML = "";
	
		randomCards.forEach((cardData) => {
			const giftCard = createGiftCard(cardData);
			giftsContainer.appendChild(giftCard);
		});
	}

	renderAllGiftCards()

export { renderGiftCards, renderAllGiftCards };
