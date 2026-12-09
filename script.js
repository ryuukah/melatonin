
const card = document.querySelector(".message-card");
const messageText = document.querySelector(".message-text");
const messageImage = document.querySelector(".message-image");

const messages = [
  {
    text: "wat are we eating tonite"
  },
  {
    text: "@martin WHY THE FUCK AREN'T YOU AT PRACTICE RN"
  },
  {
    text: "are we doing anpanman?"
  },
  {
    text: "LMAOOAOA",
    image: "gaeul.jpg",
    alt: "Gaeul saying hi"
  },
  {
    text: "james says its cold and to bring a jacket"
  },
  {
    text: "does anyone want . a matcha"
  },
  {
    text: "i'm eating your food @gayloser",
    image: "pretty.jpg",
    alt: "Snow-covered trees"
  },
  {
    text: "we still on for run bts marathon tonight?"
  }
];

let currentMessage = 0;

function showMessage(index) {
  const message = messages[index];

  card.classList.remove("message-animation");

  void card.offsetWidth;

  card.classList.add("message-animation");

  messageText.textContent = message.text;

  if (message.image) {
    messageImage.src = message.image;
    messageImage.alt = message.alt || "";

    card.classList.add("has-image");
  } else {
    messageImage.removeAttribute("src");
    messageImage.alt = "";

    card.classList.remove("has-image");
  }
}

card.addEventListener("click", () => {
  currentMessage++;

  if (currentMessage >= messages.length) {
    currentMessage = 0;
  }

  showMessage(currentMessage);
});

showMessage(currentMessage);
