function initSlider() {
	const sliderTrack = document.querySelector(".slider__track");
	const nextBtn = document.querySelector(".slider__btn-next");
	const prevBtn = document.querySelector(".slider__btn-prev");

	const defaultTotalWidth = 1993;
	let { gap: defaultGap, clicks: countClick } = getAdaptiveSettings();

	function calculatePositions() {
		const visibleWidth = sliderTrack.offsetWidth;
		const remainingWidth = defaultTotalWidth - visibleWidth + defaultGap;
		const step = remainingWidth / countClick;

		const stepPositions = [];
		for (let i = 0; i <= countClick; i++) {
			stepPositions.push(-step * i)
		};
		return stepPositions
	};

	let calcPositions = calculatePositions()
	let currentPositionIndex = 0

	const updatePosition = () => {
		sliderTrack.style.transform = `translateX(${calcPositions[currentPositionIndex]}px)`
		updateButtons()
	}

	const updateButtons = () => {
		prevBtn.disabled = currentPositionIndex === 0
		nextBtn.disabled = currentPositionIndex === calcPositions.length - 1
	}

	nextBtn.addEventListener("click", () => {
		if (currentPositionIndex < calcPositions.length - 1) {
			currentPositionIndex++
			updatePosition()
		}
	})

	prevBtn.addEventListener("click", () => {
		if (currentPositionIndex > 0) {
			currentPositionIndex--
			updatePosition()
		}
	})

	window.addEventListener("resize", () => {
		({ gap: defaultGap, clicks: countClick } = getAdaptiveSettings());
		calcPositions = calculatePositions();
		currentPositionIndex = 0;
		updatePosition();
	});

	updateButtons()
	updatePosition()
}

function getAdaptiveSettings() {
	let gap = 164;
	let clicks = 3;

	if (window.innerWidth <= 1050 && window.innerWidth >= 768) {
		gap = 16;
	} else if (window.innerWidth < 768) {
		gap = 16;
		clicks = 6;
	}

	return { gap, clicks };
}

export { initSlider }
