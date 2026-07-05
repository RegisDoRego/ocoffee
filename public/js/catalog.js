const button = document.getElementById('see-all-products-button');
const articlesList = document.getElementById('articles-list');

button.addEventListener('click', () => {
  articlesList.classList.remove('only-display-3-articles');
  button.style.display = 'none';
});

var map = L.map('map').setView([51.505, -0.09], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker = L.marker([51.5, -0.09]).addTo(map);

