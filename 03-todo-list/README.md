# 03 - Lista de Tarefas (Todo List)

Aplicação web de gerenciamento de tarefas com persistência automática no navegador via `localStorage`, permitindo criar, concluir e remover tarefas mantendo o estado salvo entre recarregamentos.

---

## 📸 Demonstração

🔗 Deploy: [Link](https://shihaiky.github.io/b7web-fullstack-com-ia/03-todo-list/)

<img src="./preview/todo-list.gif" alt="Demonstração" />

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica com formulário, `<template>` para criação dos itens da lista e atributos `data-js` para seleção no script.
- **CSS3**: Variáveis de tema, responsividade, estilização customizada e classe `.through` para marcação de tarefas concluídas.
- **JavaScript (ES6+)**: Manipulação do DOM, delegação de eventos, `FormData`, identificadores únicos com `crypto.randomUUID()` e persistência com `localStorage`.

---

## 🎯 Funcionalidades

- **Adicionar Tarefas**: Criação de novas tarefas a partir do formulário com validação para ignorar entradas vazias.
- **Marcar como Concluída**: Alternância do estado de conclusão via checkbox, aplicando o estilo riscado (`.through`) e salvando o estado atualizado.
- **Remover Tarefas**: Exclusão individual de tarefas utilizando o botão de lixeira, identificando cada item pelo seu `id` único.
- **Persistência no `localStorage`**: Carregamento automático das tarefas salvas ao abrir ou recarregar a página, restaurando tanto o texto quanto o estado marcado do checkbox e o risco no texto.

---

## 🚀 Como Executar

Por ser uma aplicação front-end pura:

1. Navegue até a pasta do projeto:
   ```bash
   cd 03-todo-list
   ```
2. Abra o arquivo `index.html` diretamente no navegador ou utilize um servidor estático local (como a extensão Live Server).

---
