/*
* www/js/main.js
*/
import {showSettings} from './views/settingsView.js';
import {showHome} from './views/homeView.js';
import {showFavorites} from './views/favoritesView.js';

showScreen();
addEventListener('hashchange', showScreen);

function showScreen() {
  const app = document.querySelector('#app');
  const route = location.hash;
  if (route === '#/favorites') {
    showFavorites();
  } else if (route === '#/settings') {
    showSettings();
  } else {
    showHome();
  }
}