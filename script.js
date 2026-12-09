
const card = document.querySelector(".message-card");
const messageText = document.querySelector(".message-text");
const messageImage = document.querySelector(".message-image");

const messages = [
  {
    text: "Do you want lasagna"
  },
  {
    text: "who is Flo and why is he texting you about your period"
  },
  {
    text: "Do you want lasagna"
  },
  {
    text: "Gaeul says hi 🐶",
    image: "gaeul.jpg",
    alt: "Gaeul saying hi"
  },
  {
    text: "Gaeul says hi 🐶",
    image: "gaeul.jpg",
    alt: "Gaeul saying hi"
  },
  {
    text: "It's cold, bring a jacket"
  },
  {
    text: "It's cold, bring a jacket"
  },
  {
    text: "Do you want . a matcha"
  },
  {
    text: "Do you want . a matcha"
  },
  {
    text: "It looks pretty today",
    image: "pretty.jpg",
    alt: "Snow-covered trees"
  },
  {
    text: "It looks pretty today",
    image: "pretty.jpg",
    alt: "Snow-covered trees"
  },
  {
    text: "who is Cloud Strife"
  },
  {
    text: "who is Cloud Strife"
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
