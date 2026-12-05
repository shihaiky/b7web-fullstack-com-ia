# 04 - Buscador de Repositórios GitHub

Aplicação web interativa para busca e exploração de repositórios públicos no GitHub através do consumo da API pública oficial do GitHub.

---

## 📸 Demonstração

🔗 Deploy: [Link](https://shihaiky.github.io/b7web-fullstack-com-ia/04-github-repo-search/)

<img src="./preview/github-repo-search.gif" alt="Demonstração" />

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica para formulários de busca, cards e layouts de listagem.
- **CSS3**: Layout moderno, variáveis de cor, responsividade e alternância de visualizações.
- **JavaScript (ES6+)**: Manipulação do DOM, requisições assíncronas com `fetch`, tratamento de erros e renderização dinâmica.
- **GitHub REST API**: Integração com o endpoint `https://api.github.com/search/repositories`.

---

## 🎯 Funcionalidades

- **Pesquisa por Tecla Enter**: Busca executada de forma controlada ao pressionar a tecla `Enter`.
- **Tratamento de Estados de Interface**:
  - ⏳ **Loading**: Indicador visual enquanto a requisição à API é processada.
  - 📋 **Resultados**: Apresentação detalhada com autor, nome, descrição, linguagem e número de estrelas.
  - 🔍 **Empty State**: Feedback claro quando nenhum repositório é encontrado.
  - ⚠️ **Erro**: Mensagem amigável caso a requisição falhe ou atinja o rate limit da API.
- **Alternância de Layout**: Visualização em formato de grade (grid) ou lista.

---

## 🚀 Como Executar

Por ser uma aplicação front-end pura:

1. Navegue até a pasta do projeto:
   ```bash
   cd 04-github-repo-search
   ```
2. Abra o arquivo `index.html` diretamente no navegador ou utilize um servidor estático local (como a extensão Live Server).

---
