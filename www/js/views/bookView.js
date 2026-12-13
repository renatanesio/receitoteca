/*
* www/js/views/bookView.js
*/

import {getBookById} from '../data/books.js';

export function showBook(id) {
  const book = getBookById(id);
  const app = document.querySelector('#app');
  if (!book) {
    app.innerHTML = `
  <a href='#/'>← Voltar</a>
  <h1>Livro não encontrado</h1>
  `;
    return;
  } 
  app.innerHTML = `
  <a href='#/'>← Voltar</a>
  <h1>${book.title}</h1>
  `;
}