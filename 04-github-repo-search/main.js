import languageColors from "./assets/colors.json" with { type: "json" };

const btnList = document.querySelector('[data-js="btn-list"]');
const btnGrade = document.querySelector('[data-js="btn-grade"]');
const repoList = document.querySelector('[data-js="repo-list"]');
const searchForm = document.querySelector('[data-js="search-form"]');

function selectBtnRepoList() {
  repoList.classList.remove("grade");
  btnGrade.classList.remove("btn_selected");

  repoList.classList.add("repo_list");
  btnList.classList.add("btn_selected");
}

function selectBtnGrade() {
  repoList.classList.remove("repo_list");
  btnList.classList.remove("btn_selected");

  repoList.classList.add("grade");
  btnGrade.classList.add("btn_selected");
}

btnList.addEventListener("click", () => {
  selectBtnRepoList();

  // Salva o nome da classe do botão selecionado em localStorage
  localStorage.setItem("btn_selected", "repo_list");
});

btnGrade.addEventListener("click", () => {
  selectBtnGrade();

  // Salva o nome da classe do botão selecionado em localStorage
  localStorage.setItem("btn_selected", "grade");
});

async function fetchGithubRepo(searchTerm) {
  const boxWarning = document.querySelector('[data-js="box-warning"]');
  const boxWarningTitle = document.querySelector('[data-js="box-warning-title"]');
  const boxWarningImg = document.querySelector('[data-js="box-warning-img"]');
  boxWarning.style.display = "none";

  try {
    const response = await fetch(`https://api.github.com/search/repositories?q=${searchTerm}&sort=stars&per_page=10`);

    if (!response.ok) {
      throw new Error(response.status);
    }

    const data = await response.json();
    const repoNotFound = data.items.length === 0;

    // Força retorna o erro 404, caso o Github retorne um array vazio []
    if (repoNotFound) {
      throw new Error("404");
    }

    return data.items;
  } catch (error) {
    boxWarning.style.display = "grid";
    boxWarningImg.setAttribute("src", "./assets/info.svg");

    // 1. Verifica se foi um erro de status HTTP lançado por você
    if (error.message === "403") {
      boxWarningTitle.textContent = "Limite de buscas atingido. Aguarde 1 minuto. \n Ou tente novamente mais tarde";
    } else if (error.message === "404") {
      boxWarningImg.setAttribute("src", "./assets/loupe.svg");
      boxWarningTitle.textContent = "Rota ou recurso não encontrado.";
    } else if (error.message === "422") {
      boxWarningTitle.textContent = "Digite um termo válido para pesquisar.";
    } else {
      // 2. Caso contrário, é erro de rede (sem internet, etc.)
      boxWarningImg.setAttribute("src", "./assets/warning.svg");
      boxWarningTitle.textContent = `Falha de conexão. Verifique sua internet. \n Erro: ${error.message}`;
    }

    // Evita erro de undefined caso o renderRepoCards tente ler o retorno
    return [];
  }
}

function createRepoCard(repo) {
  const template = document.querySelector('[data-js="repo-template"]');
  const clone = template.content.cloneNode(true);

  const img = clone.querySelector('[data-js="repo-avatar"]');
  const authorName = clone.querySelector('[data-js="repo-author"]');
  const title = clone.querySelector('[data-js="repo-title"]');
  const description = clone.querySelector('[data-js="repo-description"]');
  const repoLanguageColor = clone.querySelector('[data-js="repo-language-color"]');
  const repoLanguage = clone.querySelector('[data-js="repo-language"]');
  const repoStar = clone.querySelector('[data-js="repo-star"]');
  const repoLink = clone.querySelector('[data-js="repo-link"]');

  const color = languageColors[repo.language]?.color || "#8b949e";

  img.src = repo.owner.avatar_url;
  authorName.textContent = repo.owner.login;
  title.textContent = repo.name;
  description.textContent = repo.description || "Sem descrição disponível.";

  repoLanguageColor.style.backgroundColor = color;
  repoLanguageColor.style.boxShadow = `0px 0px 8px 0px ${color}`;

  repoLanguage.textContent = repo.language ?? "Sem linguagem";
  repoStar.textContent = Intl.NumberFormat("pt-BR", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(repo.stargazers_count);
  repoLink.href = repo.html_url;

  return clone;
}

async function renderRepoList(searchTerm) {
  const repos = await fetchGithubRepo(searchTerm);
  const fragment = document.createDocumentFragment();

  repos.forEach((repo) => fragment.appendChild(createRepoCard(repo)));
  repoList.replaceChildren(fragment);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);
  const searchTerm = formData.get("search").trim();

  if (!searchTerm) return;

  // Limpa dos os campos do formulário
  event.target.reset();
  renderRepoList(searchTerm);
});

// Seleciona automaticamente o botão de acordo com a classe salva em localStorage
const btnDefaultSelected = localStorage.getItem("btn_selected");
if (btnDefaultSelected === "grade") {
  selectBtnGrade();
} else {
  selectBtnRepoList();
}
