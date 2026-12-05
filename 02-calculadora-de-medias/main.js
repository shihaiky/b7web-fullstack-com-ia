const form = document.querySelector("[data-js='form-grade']");
const input = document.querySelector("[data-js='input']");
const btnAverageCalculate = document.querySelector("[data-js='btn-calculate']");
const btnClear = document.querySelector("[data-js='btn-clear']");

const template = document.querySelector("[data-js='grade-list']");
const ul = document.querySelector("[data-js='ul']");
const btnRemoveItem = document.querySelector("[data-js='btn-remove']");
const result = document.querySelector("[data-js='result']");

const boxInfo = document.querySelector("[data-js='box-info']");
const boxStatus = document.querySelector("[data-js='status']");
const boxMessage = document.querySelector("[data-js='message']");
const scoreMessage = document.querySelector("[data-js='score-message']");
const resultIcon = document.querySelector("[data-js='result-icon']");

let gradeList = [];
input.focus();

const formattedGrade = (grade) => Math.floor(Number(grade.replace(",", ".")));

function renderGradeList(score) {
  const clone = template.content.cloneNode(true);

  const span = clone.querySelector("span");
  const li = clone.querySelector("[data-grade]");

  span.textContent = score;
  li.dataset.grade = formattedGrade(score);

  return clone;
}

function showStatus(average) {
  if (average >= 0 && average <= 4) {
    boxStatus.textContent = "Ruim";
    boxMessage.textContent = "Você foi péssimo!";
    resultIcon.src = "./assets/icone-ruim.svg";
  } else if (average <= 7) {
    boxStatus.textContent = "Bom";
    boxMessage.textContent = "Você está indo bem!";
    resultIcon.src = "./assets/icone-bom.svg";
  } else {
    boxStatus.textContent = "Ótimo";
    boxMessage.textContent = "Você foi muito bem!";
    resultIcon.src = "./assets/done.svg";
  }

  scoreMessage.textContent = `Baseado em ${gradeList.length} notas`;
}

function calculateAverage() {
  if (gradeList.length === 0) return;

  const sum = gradeList.reduce((acc, currentGrade) => acc + currentGrade);
  const average = sum / gradeList.length;

  result.textContent = average.toFixed(2).replace(".", ",");
  showStatus(Math.floor(average));
}

function reset() {
  gradeList = [];
  ul.replaceChildren("");
  boxInfo.classList.remove("hidden");

  boxStatus.textContent = "Sem notas";
  boxMessage.textContent = "Adicione notas para ver o resultado";
  resultIcon.src = "./assets/icone-menos.svg";
  scoreMessage.textContent = "Nenhuma nota informada";
  result.textContent = "0,00";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(event.target);
  const gradeInput = formData.get("grade").trim();
  gradeList.push(formattedGrade(gradeInput));

  if (!gradeInput) return;

  const li = renderGradeList(gradeInput);
  ul.appendChild(li);

  form.reset();
  input.focus();

  boxInfo.classList.add("hidden");
});

btnClear.addEventListener("click", reset);
btnAverageCalculate.addEventListener("click", calculateAverage);

ul.addEventListener("click", (event) => {
  const notHaveDatasetBtnRemove = !(event.target.dataset.js === "btn-remove");
  if (notHaveDatasetBtnRemove) return;

  const currentLi = event.target.closest("[data-js='grade-item']");
  currentLi.remove();

  // remove nota do array de notas
  const gradeIndex = gradeList.indexOf(Number(currentLi.dataset.grade));
  gradeList.splice(gradeIndex, 1);

  if (gradeList.length === 0) reset();
  calculateAverage();
});
