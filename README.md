# Receitoteca — Panelário

Minha biblioteca de receitas: um app web leve, em HTML, CSS e JavaScript puros, para organizar receitas como livros numa estante.

## O que já funciona

- **Início** (`#/`) com a estante de livros de receitas
- **Livro** (`#/book/<id>`) com a lista de receitas daquele livro
- **Favoritos** (`#/favorites`)
- **Configurações** (`#/settings`)
- Navegação por hash, sem framework e sem etapa de build
- Layout pensado para celular, incluindo uso em paisagem

## Como rodar

Sirva a pasta `www/` com qualquer servidor estático e abra no navegador:

```bash
npx serve www
```

Depois acesse o endereço mostrado no terminal (por exemplo, `http://localhost:3000`).

> Não abra o `index.html` direto do disco (`file://`): o app usa módulos ES (`<script type="module">`), que os navegadores bloqueiam nesse modo.

## Estrutura

```
www/
├── index.html          casca da página + barra de navegação
├── css/
│   ├── base.css        estilos base
│   ├── home.css        estante / tela inicial
│   └── navbar.css      barra de navegação inferior
└── js/
    ├── main.js         roteador por hash (ponto de entrada)
    ├── data/
    │   ├── books.js    livros de receitas
    │   └── recipes.js  receitas
    └── views/
        ├── homeView.js       início / estante
        ├── bookView.js       receitas de um livro
        ├── favoritesView.js  favoritos
        └── settingsView.js   configurações
```

## Rotas

| Rota | Tela |
|---|---|
| `#/` | Início — estante de livros |
| `#/book/<id>` | Receitas de um livro |
| `#/favorites` | Favoritos |
| `#/settings` | Configurações |

## Estado do projeto

Projeto pessoal, em desenvolvimento. Os dados de livros e receitas ainda vivem em arquivos JS (`www/js/data/`); persistência no aparelho e edição de receitas são os próximos passos naturais.
