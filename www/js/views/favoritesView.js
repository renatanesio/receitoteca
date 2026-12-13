/*
* www/js/views/favoritesView.js
*/
export function showFavorites() {
  const app = document.querySelector('#app');
  app.innerHTML = `
  <h1>Favoritos</h1>
  <p>Aqui está um parágrafo da tela de favoritos.</p>
  `;
}