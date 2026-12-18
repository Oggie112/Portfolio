/** Smoothly scrolls the element with the given id into view, if it exists. */
export function scrollToSection(id: string): void {
	document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
