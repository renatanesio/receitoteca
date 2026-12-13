/*
* www/js/views/settingsView.js
*/

export function showSettings() {
  const app = document.querySelector('#app');
  app.innerHTML = `
  <h1>Configurações</h1>
  <p>Aqui está um parágrafo da tela de configurações.</p>
  `;
}