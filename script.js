document.addEventListener("DOMContentLoaded", () => {
  const yesButton = document.getElementById("yes-button");
  const noButton = document.getElementById("no-button");
  const container = document.getElementById("container");
  const headerText = document.querySelector(".header-text");
  const gifContainer = document.querySelector(".gif-container img");

  const NO_MESSAGES = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
  ];

  const GIFS = [
      "https://media.tenor.com/1G2PEzG_2SIAAAAi/sad-sad-cat.gif",
      "https://media.tenor.com/M913T2yHkKwAAAAi/sad-cat-sad-kitty.gif",
      "https://media.tenor.com/b_c8eK_iVw4AAAAi/cry-cat.gif",
      "https://media.tenor.com/Ikv2l4K8pE8AAAAi/cat-crying-cat-crying-meme.gif"
  ]

  let noCount = 0;
  let yesButtonSize = 16;
  let yesPaddingX = 25;
  let yesPaddingY = 10;

  noButton.addEventListener("click", () => {
    noCount++;
    const noMessageIndex = Math.min(noCount, NO_MESSAGES.length - 1);
    noButton.innerText = NO_MESSAGES[noMessageIndex];

    yesButtonSize += 10;
    yesPaddingX += 10;
    yesPaddingY += 5;
    yesButton.style.fontSize = `${yesButtonSize}px`;
    yesButton.style.padding = `${yesPaddingY}px ${yesPaddingX}px`;

    const gifIndex = Math.min(noCount -1, GIFS.length - 1);
    gifContainer.src = GIFS[gifIndex];

    if (noCount === 1) {
        headerText.innerText = "Soch le ache se!";
    }
    if (noCount === 2) {
        headerText.innerText = "Ek aur baar Soch le!";
    }
    if (noCount === 3) {
        headerText.innerText = "Manja na! Kitna bhav khaegi";
    }
     if (noCount === 4) {
        headerText.innerText = "Please मान जा";
    }


    if (noCount > 4) {
      noButton.style.position = "absolute";
      moveRandomEl(noButton);
    }
  });

  yesButton.addEventListener("click", () => {
    window.location.href = "yes.html";
  });

  function moveRandomEl(elm) {
    const containerRect = container.getBoundingClientRect();
    const elmRect = elm.getBoundingClientRect();
    const newTop = Math.floor(Math.random() * (containerRect.height - elmRect.height));
    const newLeft = Math.floor(Math.random() * (containerRect.width - elmRect.width));

    elm.style.top = `${newTop}px`;
    elm.style.left = `${newLeft}px`;
  }

  noButton.addEventListener("mouseenter", () => {
      if (noCount > 4) {
          moveRandomEl(noButton);
      }
  });
});
