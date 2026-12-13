/*
* www/js/main.js
*/
import {showSettings} from './views/settingsView.js';
import {showHome} from './views/homeView.js';
import {showFavorites} from './views/favoritesView.js';
import {showBook} from './views/bookView.js';

// Contorno: o preview do Spck entrega a página sem o viewport
if (!document.querySelector('meta[name="viewport"]')) {
  const meta = document.createElement('meta');
  meta.name = 'viewport';
  meta.content = 'width=device-width, initial-scale=1';
  document.head.appendChild(meta);
}

showScreen();
addEventListener('hashchange', showScreen);

function showScreen() {
  const app = document.querySelector('#app');
  const route = location.hash;
  if (route === '#/favorites') {
    showFavorites();
  } else if (route === '#/settings') {
    showSettings();
  } else if (route.startsWith('#/book/')) {
    const bookId = route.split('/').pop();
    showBook(bookId);
} else {
    showHome();
  }
}

