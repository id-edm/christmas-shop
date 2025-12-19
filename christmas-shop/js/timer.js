function initTimer() {
	const days = document.querySelector(".days");
	const hours = document.querySelector(".hours");
	const minutes = document.querySelector(".minutes");
	const seconds = document.querySelector(".seconds");
	const daysText = document.querySelector(".days-text");
	const hoursText = document.querySelector(".hours-text");
	const minutesText = document.querySelector(".minutes-text");
	const secondsText = document.querySelector(".seconds-text");

	function getNextNewYearDate() {
		const now = new Date();
		const currentYear = now.getFullYear();
		const newYearThisYear = new Date(Date.UTC(currentYear, 0, 1, 0, 0, 0));

		return now > newYearThisYear
			? new Date(Date.UTC(currentYear + 1, 0, 1, 0, 0, 0))
			: newYearThisYear
	}

	let newYear = getNextNewYearDate();

	function updTimer() {
		const nowTime = new Date();
		let newYearCountdown = newYear - nowTime;

		if (newYearCountdown <= 0) {
			newYear = getNextNewYearDate();
			newYearCountdown = newYear - nowTime;
		}

		const daysLeft = Math.floor(newYearCountdown / (1000 * 60 * 60 * 24));
		const hoursLeft = Math.floor((newYearCountdown / (1000 * 60 * 60)) % 24);
		const minutesLeft = Math.floor((newYearCountdown / (1000 * 60)) % 60);
		const secondsLeft = Math.floor((newYearCountdown / 1000) % 60);

		days.textContent = daysLeft;
		daysText.textContent = (daysLeft, "days");
		hours.textContent = hoursLeft;
		hoursText.textContent = (hoursLeft, "hours");
		minutes.textContent = minutesLeft;
		minutesText.textContent = (minutesLeft, "minutes");
		seconds.textContent = secondsLeft;
		secondsText.textContent = (secondsLeft, "seconds");
	};

	updTimer();
	setInterval(updTimer, 1000);
};

export { initTimer }
