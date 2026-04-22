let observer = new MutationObserver(updateBadge);
observer.observe(document.querySelector('title'), { childList: true });

function updateBadge() {
	// Extract a number in parens at the start of the title.
	let unreadCount = parseInt(document.title.match(/^\((\d+)\)/)?.[1]);
	if (!unreadCount) {
		unreadCount = 0;
	}
	navigator.setAppBadge(unreadCount);
}
updateBadge();
