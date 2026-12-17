const checkoutUrl = "https://pay.kiwify.com.br/NK7rZ0H";

const buyButton = document.querySelector("#buy-button");
const checkoutStatus = document.querySelector("#checkout-status");
const year = document.querySelector("#year");
const quizzes = document.querySelectorAll(".quiz-card");

year.textContent = new Date().getFullYear();

quizzes.forEach((quiz) => {
  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = quiz.querySelector(".quiz-feedback");
    const answer = quiz.querySelector('input[type="radio"]:checked');

    feedback.classList.remove("is-correct", "is-incorrect");
    if (!answer) {
      feedback.textContent = "Selecione uma alternativa antes de conferir.";
      feedback.classList.add("is-incorrect");
      return;
    }

    if (answer.value === quiz.dataset.answer) {
      feedback.textContent = `Resposta correta! ${quiz.dataset.explanation}`;
      feedback.classList.add("is-correct");
    } else {
      feedback.textContent = `Ainda não. Reveja o módulo e tente novamente. ${quiz.dataset.explanation}`;
      feedback.classList.add("is-incorrect");
    }
  });
});

if (checkoutUrl) {
  try {
    const url = new URL(checkoutUrl);
    if (url.protocol !== "https:") {
      throw new Error("O checkout deve usar HTTPS.");
    }

    buyButton.href = url.href;
    buyButton.target = "_blank";
    buyButton.rel = "noopener noreferrer";
    buyButton.classList.remove("is-unavailable");
    buyButton.removeAttribute("aria-disabled");
    checkoutStatus.textContent = "Você será direcionado ao checkout seguro da Kiwify.";
  } catch (error) {
    buyButton.removeAttribute("href");
    buyButton.setAttribute("aria-disabled", "true");
    buyButton.classList.add("is-unavailable");
    checkoutStatus.textContent = "O link de checkout configurado é inválido. Confira o endereço HTTPS.";
    console.error(error);
  }
} else {
  buyButton.removeAttribute("href");
  buyButton.setAttribute("aria-disabled", "true");
  buyButton.classList.add("is-unavailable");
}
