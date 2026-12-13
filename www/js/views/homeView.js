/*
* www/js/views/homeView.js
*/
import {getBooks} from '../data/books.js';

export function showHome() {
  const books = getBooks();
  const cards = books.map((book) => `
  <a class="book" style="background: ${book.color}; color: ${book.fontColor}" href="#/book/${book.id}" >
    <h2>${book.title}</h2>
    
</a>
`).join('');
  
  const app = document.querySelector('#app');
  app.innerHTML = `
  <h1>Minha biblioteca</h1>
  <p>Meus Livros</p>
  <div class="shelf">
  ${cards}
  </div>
  `;
}