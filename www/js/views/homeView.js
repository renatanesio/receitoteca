/*
* www/js/views/homeView.js
*/

export function showHome() {
  const app = document.querySelector('#app');
  app.innerHTML = `
  <h1>Início</h1>
  <p>Aqui está um parágrafo da tela de início.</p>
  `;
}