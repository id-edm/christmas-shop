function initBurger() {
	const body = document.body
	const menuBtn = document.querySelector(".burger__btn")
	const menuMobile = document.querySelector(".nav__list")
	const navItem = menuMobile.querySelectorAll(".nav__item")

	function toggleClassesBurger() {
		body.classList.toggle("scroll--stop")
		menuBtn.classList.toggle("burger--transform")
		menuMobile.classList.toggle("burger--open")
		if (menuMobile.classList.contains("burger--open")) {
			menuMobile.classList.add("with--transition")
		} else {
			setTimeout(() => {
				menuMobile.classList.remove("with--transition")
			}, 400)
		}
	}

	menuBtn.addEventListener("click", () => {
		toggleClassesBurger()
	})

	navItem.forEach(element => {
		element.addEventListener("click", () => {
			toggleClassesBurger()
		})
	})

	window.addEventListener("resize", () => {
		if (window.innerWidth > 768.5) {
			menuBtn.classList.remove("burger--transform")
			menuMobile.classList.remove("with--transition");
			menuMobile.classList.remove("burger--open")
		}
	})
}

export { initBurger }
