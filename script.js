
const card = document.querySelector(".message-card");
const messageText = document.querySelector(".message-text");
const messageImage = document.querySelector(".message-image");

// Group chat messages
const messages = [
  {
    sender: "kono",
    text: "what are we eating tonite (no kebab)"
  },
  {
    sender: "jjami",
    text: "@martin WHY THE FUCK AREN'T YOU AT PRACTICE RN"
  },
  {
    sender: "ex model",
    text: "can someone text me the scheduele for tmrw?"
  },
  {
    sender: "kono",
    text: "LMAOOAOA",
    image: "gaeul.jpg",
    alt: "Gaeul saying hi"
  },
  {
    sender: "princess",
    text: "james says its cold and to bring a jacket"
  },
  {
    sender: "jjami",
    text: "who tf used my credit card and spent 20 dollars on ROBUX out of all things"
  },
  {
    sender: "kono",
    text: "i'm eating your food @gayloser",
    image: "pretty.jpg",
    alt: "Snow-covered trees"
  },
  {
    sender: "martini",
    text: "we still on for run bts marathon tonight?"
  }
];

let currentMessage = 0;

// Display a message
function showMessage(index) {
  const message = messages[index];

  card.classList.remove("message-animation");

  void card.offsetWidth;

  card.classList.add("message-animation");

  // Display sender and message
  messageText.innerHTML = `
    <span class="sender-name">${message.sender}</span>
    <span class="message-body">${message.text}</span>
  `;

  // Display image if available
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

// Change message on click, one at a time
card.addEventListener("click", () => {
  currentMessage++;

  if (currentMessage >= messages.length) {
    currentMessage = 0;
  }

  showMessage(currentMessage);
});

// Initial message
showMessage(currentMessage);
