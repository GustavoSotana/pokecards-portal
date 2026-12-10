# 🃏 PokéCards TCG — Portal Elemental de Cartas Colecionáveis

Portal web multipáginas desenvolvido como Projeto Integrador Final do Curso Técnico em Desenvolvimento de Sistemas, integrando consumo assíncrono da **PokéAPI**, Engenharia de Requisitos e Gestão Ágil no GitHub.

---

## 📋 1. Levantamento de Requisitos e Regras de Negócio

### Requisitos Funcionais (RF)
* **RF01:** A página de cada tipo elemental deve consultar o endpoint de tipos da PokéAPI (`/api/v2/type/{elemento}`) e renderizar dinamicamente pelo menos 6 cartas de personagens pertencentes àquela categoria.
* **RF02:** O portal deve exibir um indicador visual de carregamento (*loading*) enquanto as requisições assíncronas estiverem em andamento.
* **RF03:** O sistema deve exibir uma mensagem amigável de erro caso a conexão com a PokéAPI falhe ou retorne status HTTP inválido.
* **RF04:** Todas as 6 páginas devem possuir uma barra de navegação superior (`<nav>`) unificada que permita transitar entre a Home, as 4 páginas elementais e a página da Equipe sem links quebrados.
* **RF05:** Cada carta colecionável deve exibir a ilustração oficial de alta definição (`official-artwork`), badges com todos os tipos do Pokémon, altura, peso e barra de pontos de vida (HP).
* **RF06:** A página `equipe.html` deve listar todos os 5 integrantes do grupo com foto local, nome completo, papel ágil, atribuições técnicas e link externo para o perfil do GitHub.

### Requisitos Não Funcionais (RNF)
* **RNF01:** A listagem de cartas colecionáveis deve ser responsiva, exibindo 3 colunas em Desktop (`> 1024px`), 2 colunas em Tablets (`601px` a `1024px`) e 1 coluna em Smartphones (`<= 600px`) via CSS Grid.
* **RNF02:** O código HTML5 deve utilizar tags semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) para acessibilidade e SEO.
* **RNF03:** As requisições paralelas dos detalhes de cada Pokémon devem utilizar `Promise.all()` para otimizar o tempo de carregamento da página.
* **RNF04:** A arquitetura do projeto deve manter estrita separação de responsabilidades (`css/global.css`, `css/cards.css`, `css/temas.css` e `js/api.js`).
* **RNF05:** Todas as imagens locais (`img/logo.png` e `img/equipe/`) devem utilizar caminhos relativos compatíveis com hospedagem estática (GitHub Pages).

### Regras de Negócio (RN)
* **RN01:** Como a PokéAPI devolve altura em decímetros e peso em hectogramas, o sistema deve converter esses valores dividindo-os por 10 (exibindo metros com 1 casa decimal e quilogramas com 1 casa decimal).
* **RN02:** O nome de cada Pokémon no cabeçalho da carta deve ser exibido integralmente em letras MAIÚSCULAS, precedido do símbolo `#` e seu ID numérico.
* **RN03:** Caso um Pokémon retornado pela API não possua `official-artwork` disponível, o sistema deve aplicar uma imagem alternativa (`front_default`) para evitar imagens quebradas.
* **RN04:** Nenhum integrante pode realizar *commits* diretamente na branch `main`; toda alteração exige uma *branch* dedicada e revisão via *Pull Request*.

---

## 🖼️ 2. Descrição Textual da Página Inicial (`index.html`)
* **Cabeçalho e Navegação (`<header>` / `<nav>`):** Logo do PokéCards TCG à esquerda e menu horizontal responsivo à direita com links para Início, Fogo, Água, Terra, Planta e Equipe.
* **Seção Hero (`<section class="hero">`):** Título principal de boas-vindas, subtítulo explicativo sobre a coleção elemental e botões de acesso rápido para explorar cada baralho elemental.
* **Seção Arquitetura & API (`<section class="info-grid">`):** Grade informativa explicando o funcionamento da PokéAPI (arquitetura RESTful, retorno em JSON aberto, CORS habilitado e ausência de API Key) e as tecnologias utilizadas (HTML5, CSS3 Grid/Flexbox e JavaScript ES6+).
* **Rodapé (`<footer>`):** Créditos acadêmicos do Curso Técnico em Desenvolvimento de Sistemas e referência aos dados públicos da PokéAPI.

---

## 📐 3. Prototipação (Wireframe) & Kanban
* **Quadro Kanban:** Gerenciado na aba *Projects* deste repositório com as colunas *To Do*, *In Progress*, *Review* e *Done*.
* **Wireframe:** Estrutura visual das 6 páginas e anatomia das cartas colecionáveis TCG (Cabeçalho com `#ID` e nome, moldura elemental, artwork oficial, badges de tipo, medidas convertidas e barra de HP). *(Adicionar link do Figma/Canva ou imagem na pasta `docs/`).*

---

## 👥 4. Equipe e Cronograma Interno (~20h/aluno)

| Integrante | Papel Ágil | Entregas Principais | Carga Horária |
| :--- | :--- | :--- | :---: |
| **Gustavo** | Scrum Master / Líder Técnico | Setup do repositório GitHub, convite dos colaboradores, gestão do Kanban, proteção da `main` e entrega oficial | 20h |
| **Enzo** | Product Owner / Documentador (Vice-Líder) | Elicitação de requisitos (`RF`/`RNF`/`RN`), redação técnica do `README.md`, Wireframe e aceite das entregas | 20h |
| **Kawan** | Dev Frontend: Marcação e Estilos | Estruturação HTML5 semântica das 6 páginas, barra de navegação global, estilos TCG (`cards.css`, `temas.css`) e responsividade | 20h |
| **Rhuan** | Dev Frontend: Integração e Lógica | Implementação assíncrona em `js/api.js`, consumo da PokéAPI com `Promise.all`, conversão de unidades e manipulação do DOM | 20h |
| **Lucas** | QA Tester & Code Reviewer | Revisão formal de Pull Requests, testes de responsividade (Desktop/Tablet/Mobile) e simulação de falhas de rede | 20h |

---

## 🗓️ 5. Marcos de Entrega
* **Marco 1 (08/12/2026):** Planejamento, Requisitos (`README.md`), Cronograma, Kanban e Descrição da Home.
* **Marco 2 (10/12/2026):** Setup do Repositório Público, Estrutura de Pastas, Wireframe e Arquivos Base (`index.html`, `equipe.html`, `global.css`).
* **Marco 3 (15/12/2026):** Consumo dinâmico da PokéAPI (`js/api.js`), 4 páginas elementais funcionais, estados de *loading*/erro e *Pull Requests* mesclados na `main`.
