/*
* www/js/views/bookView.js
*/

import {getBookById} from '../data/books.js';
import {getRecipesByBook} from '../data/recipes.js';

export function showBook(id) {
  const book = getBookById(id);
  const app = document.querySelector('#app');
  let content = `
  <a href='#/'>← Voltar</a>`
  if (!book) {
    content += `
  <h1>Livro não encontrado</h1>
  `;
  } else {
    content += `
  <h1>${book.title}</h1>
  `;
  const recipes = getRecipesByBook(book.id);
  
  if (!recipes.length) {
    content += `
    <p>Nenhuma receita ainda.</p>
    `;
  } else {
      const recipeItems = `<ul class="recipe-list">` + recipes.map(recipe => `
      <li class="recipe-item"><a href='#/recipe/${recipe.id}'>${recipe.title}</a></li>`).join('') + `</ul>`;
      content += recipeItems;
    }
  }
  
  app.innerHTML = content;
}