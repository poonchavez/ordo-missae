const searchInput = document.querySelector("[data-book-search]");
const bookCards = [...document.querySelectorAll("[data-book-card]")];
const emptyState = document.querySelector("[data-empty-state]");

if (searchInput && emptyState) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleBooks = 0;

    for (const card of bookCards) {
      const searchText = card.dataset.search?.toLocaleLowerCase() ?? "";
      const isVisible = searchText.includes(query);
      card.hidden = !isVisible;
      visibleBooks += Number(isVisible);
    }

    emptyState.hidden = visibleBooks > 0;
  });
}
