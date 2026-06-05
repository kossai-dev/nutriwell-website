const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const revealItems = document.querySelectorAll(".reveal");

revealItems.forEach((item, index) => {
  window.setTimeout(() => {
    item.classList.add("is-visible");
  }, 90 * index);
});