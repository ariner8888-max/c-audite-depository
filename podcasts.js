
const podcastList = document.getElementById('podcastList');
const allItems = Array.from(document.querySelectorAll('.podcast-item'));

function render(items) {
  podcastList.innerHTML = '';
  items.forEach(item => podcastList.appendChild(item));
}

function filterPrice(type) {
  const filtered = allItems.filter(item => {
    const price = parseFloat(item.dataset.price);
    return type === 'more' ? price > 5 : price < 5;
  });
  render(filtered);
}

function filterSize(type) {
  const filtered = allItems.filter(item => {
    return type === 'more' ? item.dataset.size === 'more' : item.dataset.size === 'less';
  });
  render(filtered);
}

function sortAlphabetically() {
  const sorted = [...allItems].sort((a, b) => {
    return a.dataset.title.localeCompare(b.dataset.title);
  });
  render(sorted);
}

function resetFilters() {
  render(allItems);
}

document.addEventListener('DOMContentLoaded', () => {
  render(allItems);
});
