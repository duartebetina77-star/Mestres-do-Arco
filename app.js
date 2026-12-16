const checkoutUrl = "https://kiwify.app/sf03clJ";

const buyButton = document.querySelector("#buy-button");
const checkoutStatus = document.querySelector("#checkout-status");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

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
