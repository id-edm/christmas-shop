function initTimer() {
	const days = document.querySelector(".days");
	const hours = document.querySelector(".hours");
	const minutes = document.querySelector(".minutes");
	const seconds = document.querySelector(".seconds");
	const daysText = document.querySelector(".days-text");
	const hoursText = document.querySelector(".hours-text");
	const minutesText = document.querySelector(".minutes-text");
	const secondsText = document.querySelector(".seconds-text");

	const newYear = new Date(Date.UTC(2025, 0, 1, 0, 0, 0));

	function declineWord(num, word) {
		return num === 1 ? word : word + "s";
	};

	function updTimer() {
		const nowTime = new Date();
		const newYearCountdown = newYear - nowTime;

		const daysLeft = Math.floor(newYearCountdown / (1000 * 60 * 60 * 24));
		const hoursLeft = Math.floor((newYearCountdown / (1000 * 60 * 60)) % 24);
		const minutesLeft = Math.floor((newYearCountdown / (1000 * 60)) % 60);
		const secondsLeft = Math.floor((newYearCountdown / 1000) % 60);

		days.textContent = daysLeft;
		daysText.textContent = declineWord(daysLeft, "day");
		hours.textContent = hoursLeft;
		hoursText.textContent = declineWord(hoursLeft, "hour");
		minutes.textContent = minutesLeft;
		minutesText.textContent = declineWord(minutesLeft, "minute");
		seconds.textContent = secondsLeft;
		secondsText.textContent = declineWord(secondsLeft, "second");
	};

	updTimer();
	setInterval(updTimer, 1000);
};

export { initTimer }
