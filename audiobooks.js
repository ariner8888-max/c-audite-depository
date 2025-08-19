function toggleDropdown(id) {
  const el = document.getElementById(id);
  el.style.display = el.style.display === 'block' ? 'none' : 'block';
}

function sortAlphabetically() {
  const list = document.getElementById("bookList");
  const items = Array.from(list.getElementsByClassName("book-item"));
  items.sort((a, b) => {
    const titleA = a.querySelector(".book-title").textContent.trim().toLowerCase();
    const titleB = b.querySelector(".book-title").textContent.trim().toLowerCase();
    return titleA.localeCompare(titleB);
  });
  list.innerHTML = "";
  items.forEach(item => list.appendChild(item));
}

function filterByAuthor(authorName) {
  const items = document.querySelectorAll(".book-item");
  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(authorName.toLowerCase()) ? "flex" : "none";
  });
}

function filterByPrice(maxPrice) {
  const items = document.querySelectorAll(".book-item");
  items.forEach(item => {
    const match = item.textContent.match(/Price:\s*([\d.]+)€/i);
    if (match) {
      const price = parseFloat(match[1]);
      item.style.display = price < maxPrice ? "flex" : "none";
    }
  });
}

function filterByGenre(genre) {
  const items = document.querySelectorAll(".book-item");
  items.forEach(item => {
    const genreText = item.getAttribute("data-genre") || "";
    const genres = genreText.toLowerCase().split(",").map(g => g.trim());
    item.style.display = genres.includes(genre.toLowerCase()) ? "flex" : "none";
  });
}

function resetFilters() {
  const items = document.querySelectorAll(".book-item");
  items.forEach(item => {
    item.style.display = "flex";
  });

  const dropdowns = document.querySelectorAll(".dropdown");
  dropdowns.forEach(drop => {
    drop.style.display = "none";
  });
}
