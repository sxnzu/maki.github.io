const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const catImg = document.querySelector(".cat-img");
const buttonsContainer = document.querySelector(".buttons");
const title = document.querySelector(".title");

let noCount = 0;

yesButton.addEventListener("click", handleYesClick);
noButton.addEventListener("click", handleNoClick);

function handleYesClick() {
  buttonsContainer.classList.add("hidden");
  title.textContent = "Yay!!! 💖🥰";
  changeImage("yes");
}

function handleNoClick() {
  noCount++;
  resizeYesButton();
  updateNoButtonText();
  changeImage(noCount);
}

function resizeYesButton() {
  const computedStyle = window.getComputedStyle(yesButton);
  const fontSize = parseFloat(computedStyle.getPropertyValue("font-size"));
  yesButton.style.fontSize = `${fontSize * 1.3}px`;
}

function generateMessage(noCount) {
  const messages = [
    "No",
    "Are you sure?",
    "Babyy please 🥺",
    "Don’t do this to me :(",
    "You’re breaking my heart 💔",
    "I’m gonna cry..."
  ];

  return messages[Math.min(noCount, messages.length - 1)];
}

function updateNoButtonText() {
  noButton.textContent = generateMessage(noCount);
}

function changeImage(image) {
  if (image === "yes") {
    catImg.src = "cat-yes.jpg";
  } else {
    const index = Math.min(image, 5);
    catImg.src = `cat-${index}.jpg`;
  }
}
