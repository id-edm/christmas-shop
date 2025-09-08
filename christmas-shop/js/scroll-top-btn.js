function scrollTopBtn() {
	const btnScrollTop = document.querySelector(".top__scroll");

	function toggleScrollBtn() {
		const isSmallScreen = window.innerWidth <= 768
		const isScrollDown = window.scrollY > 300

		if (isSmallScreen && isScrollDown) {
			btnScrollTop.classList.add("top__scroll--visible")
		} else {
			btnScrollTop.classList.remove("top__scroll--visible")
		}
	};

	window.addEventListener("resize", toggleScrollBtn);
	window.addEventListener("scroll", toggleScrollBtn);

	toggleScrollBtn();

	btnScrollTop.addEventListener('click', () => {
		window.scrollTo({
			top: 0
		});
	})
}

export { scrollTopBtn };
