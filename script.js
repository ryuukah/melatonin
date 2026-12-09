
const card = document.querySelector(".message-card");
const messageText = document.querySelector(".message-text");
const messageImage = document.querySelector(".message-image");

// Image files should be in the same folder as index.html.
const messages = [
  {
    text: "who is Flo and why is he texting you about your period"
  },
  {
    text: "Do you want lasagna"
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
    text: "it looks pretty today",
    image: "pretty.jpg",
    alt: "Snow-covered cherry trees"
  },
  {
    text: "it looks pretty today",
    image: "pretty.jpg",
    alt: "Snow-covered cherry trees"
  },
  {
    text: "who is Cloud Strife"
  },
  {
    text: "who is Cloud Strife"
  }
];

function showMessage(index) {
  const item = messages[index];

  messageText.textContent = item.text;

  if (item.image) {
    messageImage.src = item.image;
    messageImage.alt = item.alt || "";
    card.classList.add("has-image");
  } else {
    messageImage.removeAttribute("src");
    messageImage.alt = "";
    card.classList.remove("has-image");
  }
}

// Message sequence timing
const sequence = [
  [0, 0],
  [0.5, 1],
  [1, 2],
  [1.5, 3],
  [2.3, 4],
  [2.5, 5],
  [3.0, 6],
  [3.5, 7],
  [4.0, 8],
  [4.5, 9],
  [5.2, 10],
  [6.0, 11],
  [6.8, 12]
];

let step = 0;

showMessage(sequence[0][1]);

function advance() {
  step = (step + 1) % sequence.length;

  showMessage(sequence[step][1]);

  const nextDelay =
    ((sequence[(step + 1) % sequence.length][0] -
      sequence[step][0] + 7.37) % 7.37) * 1000;

  timer = setTimeout(advance, Math.max(250, nextDelay));
}

let timer = setTimeout(advance, 500);
