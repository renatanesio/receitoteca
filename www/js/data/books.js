/*
* www/js/data/books.js
*/

export function getBooks() {
  const books = [{
    id: 1,
    title: "Receitas do Dia a Dia",
    color: "#B52E59",
    fontColor: "#FFFFFF",
    accent: "#F5B7CE"
  },{
    id: 2,
    title: "Comidas Congeláveis",
    color: "#286A8A",
    fontColor: "#FFFFFF",
    accent: "#A9D9ED"
  },{
    id: 3,
    title: "Receitas Saudáveis",
    color: "#527A45",
    fontColor: "#FFFFFF",
    accent: "#C6D9A5"
  },{
    id:4,
    title: "Pratos Rápidos", 
    color: "#A94F1E",
    fontColor: "#FFFFFF",
    accent: "#F5C28E"
  },{
    id:5,
    title: "Receitas para a Família", 
    color: "#286B78",
    fontColor: "#FFFFFF",
    accent: "#A9D6D5"
  }, {
    id:6,
    title: "Sobremesas Felizes",
    color:"#874568",
    fontColor:"#FFFFFF",
    accent: "#E7B9D0"
  }
  ];
  return books;
}

export function getBookById(id) {
  const book = getBooks().find(b => b.id == Number(id));
  return book;
}