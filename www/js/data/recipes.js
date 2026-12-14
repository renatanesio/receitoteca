/*
* www/js/data/recipes.js
*/

export function getRecipes() {
  const recipes = [
  { title: "Frango Cremoso com Batatas", bookIds: [1, 2, 3, 5], id: 1
  },
  { title: "Panqueca de Carne Moída", bookIds: [1, 3, 5], id: 2
  },
  { title: "Lasanha à Bolonhesa", bookIds: [1, 2, 5], id: 3
  },
  { title: "Escondidinho de Frango", bookIds: [1, 2, 3, 5], id: 4},
  { title: "Arroz de Forno", bookIds: [1, 2, 4, 5], id: 5 },
  { title: "Strogonoff de Frango", bookIds: [1, 4, 5], id: 6 },
  { title: "Quiche de Legumes", bookIds: [2, 3, 4, 5], id: 7},
  { title: "Sopa Cremosa de Abóbora", bookIds: [1, 2, 3, 5], id: 8 },
  { title: "Macarrão ao Molho de Tomate", bookIds: [1, 3, 4, 5], id: 9},
  { title: "Torta de Liquidificador", bookIds: [1, 2, 4, 5], id: 10 },
  { title: "Bolo de Cenoura com Chocolate", bookIds: [1, 5, 6], id: 11 },
  { title: "Brownie de Chocolate", bookIds: [4, 6], id: 12 },
  { title: "Mousse de Maracujá", bookIds: [1, 5, 6], id: 13 },
  { title: "Cookies de Banana e Aveia", bookIds: [2, 3, 6], id: 14 },
  { title: "Pudim de Leite Condensado", bookIds: [5, 6], id:15 }
];
  return recipes;
}

export function getRecipesByBook(bookId) {
  const recipes = getRecipes().filter(recipe => recipe.bookIds.includes(Number(bookId)));
  return recipes;
}