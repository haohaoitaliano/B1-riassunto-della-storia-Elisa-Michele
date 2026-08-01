const answers = [
  "hanno litigato", "passava", "trascurava", "è andata", "ha incontrato",
  "aveva", "ha trovato", "ha chiesto", "era", "si è arrabbiata",
  "è andata", "è arrivata", "doveva", "ha notato", "sembrava",
  "ha chiesto", "si è confidato", "ha raccontato", "ha deciso", "ha telefonato",
  "ha proposto", "è arrivata", "ha incontrato", "ha spento", "ha promesso",
  "ha incontrato", "ha trovato", "ha detto", "era", "ha trovato", "ha invitati"
];

const verbs = [
  "litigare", "passare", "trascurare", "andare", "incontrare", "avere",
  "trovare", "chiedere", "essere", "arrabbiarsi", "andare", "arrivare",
  "dovere", "notare", "sembrare", "chiedere", "confidarsi", "raccontare",
  "decidere", "telefonare", "proporre", "arrivare", "incontrare", "spegnere",
  "promettere", "incontrare", "trovare", "dire", "essere", "trovare", "invitare"
];

const contexts = [
  "Michele ed Elisa ___ perché, durante la cena…",
  "Durante la cena, Michele ___ troppo tempo a fotografare i piatti…",
  "Michele passava troppo tempo a fotografare i piatti e ___ Elisa.",
  "Dopo il litigio, Elisa ___ a dormire da sua madre.",
  "Il giorno dopo, nell’ufficio del Comune, Michele ___ Lucia Rigoni.",
  "Lucia ___ bisogno di un certificato di nascita.",
  "Michele ___ due persone con lo stesso nome…",
  "Michele ha trovato due persone con lo stesso nome e le ___…",
  "Michele le ha chiesto se ___ nata nel 1975 o nel 1951.",
  "Lucia ___ molto…",
  "Lucia si è arrabbiata molto ed ___ a parlare con la collega di Michele.",
  "Poco dopo, Paola ___ al Comune con il suo amico Javier…",
  "Javier ___ cambiare residenza.",
  "Dopo averlo aiutato con i documenti, Paola ___ che Michele sembrava un po’ giù.",
  "Paola ha notato che Michele ___ un po’ giù…",
  "Paola gli ___ che cosa era successo.",
  "Michele allora ___ con lei…",
  "Michele si è confidato con lei e le ___ del litigio con Elisa.",
  "Paola ___ di aiutarli di nascosto…",
  "Paola ha deciso di aiutarli di nascosto: ___ a Elisa…",
  "Paola ha telefonato a Elisa e le ___ di vedersi alla Locanda Imperfetta.",
  "Quando Elisa ___ al ristorante…",
  "Quando Elisa è arrivata al ristorante, ___ Michele.",
  "Lui ___ il telefono…",
  "Lui ha spento il telefono e le ___ di passare una serata solo con lei.",
  "Al ristorante Michele ___ di nuovo la signora Rigoni.",
  "All’inizio, però, lei non ___ la prenotazione…",
  "Lei non ha trovato la prenotazione e ___ che il ristorante era al completo.",
  "Lei ha detto che il ristorante ___ al completo.",
  "Alla fine ___ il nome di Michele…",
  "Alla fine ha trovato il nome di Michele e li ___ ad accomodarsi."
];

const form = document.querySelector("#exercise-form");
const inputs = [...document.querySelectorAll(".blank input")];
const checkButton = document.querySelector("#check-button");
const retryButton = document.querySelector("#retry-button");
const results = document.querySelector("#results");
const feedbackList = document.querySelector("#feedback-list");

document.querySelector("#question-count").textContent = answers.length;
document.querySelector("#score").textContent = `0 / ${answers.length}`;

function normalize(value) {
  return value
    .normalize("NFC")
    .replace(/[‘’‛`´]/g, "'")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("it-IT");
}

function createFeedback(index, value, state) {
  const item = document.createElement("article");
  item.className = `feedback-item feedback-item--${state}`;

  const statusText = state === "correct"
    ? "✓ Corretto"
    : state === "wrong"
      ? "✗ Risposta errata"
      : "✗ Non hai risposto";

  const top = document.createElement("div");
  top.className = "feedback-item__top";
  const title = document.createElement("strong");
  title.textContent = `${index + 1}. (${verbs[index]})`;
  const status = document.createElement("span");
  status.className = "status";
  status.textContent = statusText;
  top.append(title, status);

  const context = document.createElement("p");
  context.className = "feedback-context";
  context.textContent = contexts[index];
  item.append(top, context);

  if (state !== "empty") {
    const studentAnswer = document.createElement("p");
    studentAnswer.className = "feedback-answer";
    studentAnswer.innerHTML = "<span>La tua risposta:</span> ";
    studentAnswer.append(document.createTextNode(value.trim()));
    item.append(studentAnswer);
  }

  if (state !== "correct") {
    const correctAnswer = document.createElement("p");
    correctAnswer.className = "feedback-answer";
    correctAnswer.innerHTML = "<span>Risposta corretta:</span> ";
    correctAnswer.append(document.createTextNode(answers[index]));
    item.append(correctAnswer);
  }

  return item;
}

function checkAnswers() {
  let correct = 0;
  let wrong = 0;
  let empty = 0;
  feedbackList.replaceChildren();

  inputs.forEach((input, index) => {
    const value = input.value;
    const normalized = normalize(value);
    let state;

    if (!normalized) {
      state = "empty";
      empty += 1;
    } else if (normalized === normalize(answers[index])) {
      state = "correct";
      correct += 1;
    } else {
      state = "wrong";
      wrong += 1;
    }

    feedbackList.append(createFeedback(index, value, state));
  });

  document.querySelector("#score").textContent = `${correct} / ${answers.length}`;
  document.querySelector("#correct-count").textContent = correct;
  document.querySelector("#wrong-count").textContent = wrong;
  document.querySelector("#empty-count").textContent = empty;

  const perfect = correct === answers.length;
  document.querySelector("#result-message").textContent = perfect
    ? "Ottimo lavoro! Hai completato correttamente tutto il riassunto."
    : "Controlla la differenza tra passato prossimo e imperfetto.";
  document.querySelector("#result-message-zh").textContent = perfect
    ? "太棒了！你正确完成了整篇故事总结。"
    : "请再次检查近过去时和未完成过去时的区别。";

  results.hidden = false;
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetExercise() {
  form.reset();
  feedbackList.replaceChildren();
  results.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.setTimeout(() => inputs[0].focus({ preventScroll: true }), 350);
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("keydown", (event) => {
  if (event.key === "Enter") event.preventDefault();
});
checkButton.addEventListener("click", checkAnswers);
retryButton.addEventListener("click", resetExercise);
