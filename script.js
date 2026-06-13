const levelArea = document.querySelector("#levelArea");
const message = document.querySelector("#message");
const levelNumber = document.querySelector("#levelNumber");
const levelTotal = document.querySelector("#levelTotal");
const progress = document.querySelector("#progress");

let currentLevel = 0;
let canClickGreen = false;

const levels = [
  levelCheckbox,
  levelFindHuman,
  levelSlider,
  levelMemory,
  levelPatience
];

levelTotal.textContent = levels.length;

function renderLevel() {
  message.textContent = "";
  message.className = "message";

  levelNumber.textContent = currentLevel + 1;
  progress.style.width = `${(currentLevel / levels.length) * 100}%`;

  levels[currentLevel]();
}

function completeLevel(text = "Correct. Human confirmed ✅") {
  message.textContent = text;
  message.className = "message good";
  sprinkle();

  setTimeout(() => {
    currentLevel++;

    if (currentLevel >= levels.length) {
      renderWin();
    } else {
      renderLevel();
    }
  }, 800);
}

function fail(text = "Nope. Suspicious robot behavior detected 🤖") {
  message.textContent = text;
  message.className = "message bad";
}

function levelCheckbox() {
  levelArea.innerHTML = `
    <h2>Level 1: The classic test</h2>
    <p>Click the checkbox to prove you are not a robot.</p>
    <button id="humanCheck" class="big-button">☐ I am not a robot</button>
  `;

  document.querySelector("#humanCheck").addEventListener("click", () => {
    completeLevel("Checkbox accepted ✅");
  });
}

function levelFindHuman() {
  const icons = ["🤖", "🤖", "🤖", "🤖", "🧑", "🤖", "🤖", "🤖"];

  levelArea.innerHTML = `
    <h2>Level 2: Find the human</h2>
    <p>Click the human. Do not click the robots.</p>
    <div class="grid">
      ${icons.map(icon => `<button class="tile" data-icon="${icon}">${icon}</button>`).join("")}
    </div>
  `;

  document.querySelectorAll(".tile").forEach(tile => {
    tile.addEventListener("click", () => {
      if (tile.dataset.icon === "🧑") {
        completeLevel("You found the human 🧑");
      } else {
        fail("That was a robot. Try again.");
      }
    });
  });
}

function levelSlider() {
  const target = 42;

  levelArea.innerHTML = `
    <h2>Level 3: Human precision test</h2>
    <p>Move the slider close to <strong>${target}</strong>.</p>
    <input id="slider" class="slider" type="range" min="0" max="100" value="0">
    <p>Value: <strong id="sliderValue">0</strong></p>
    <button id="checkSlider">Check</button>
  `;

  const slider = document.querySelector("#slider");
  const sliderValue = document.querySelector("#sliderValue");

  slider.addEventListener("input", () => {
    sliderValue.textContent = slider.value;
  });

  document.querySelector("#checkSlider").addEventListener("click", () => {
    const value = Number(slider.value);

    if (Math.abs(value - target) <= 3) {
      completeLevel("Close enough. Human hands detected ✋");
    } else {
      fail("Too far away. Try closer to 42.");
    }
  });
}

function levelMemory() {
  const sequence = ["🐱", "🚀", "🍕", "⭐"];
  const buttons = ["⭐", "🐱", "🍕", "🚀"];
  let index = 0;

  levelArea.innerHTML = `
    <h2>Level 4: Memory test</h2>
    <p>Click the emojis in this order:</p>
    <div class="sequence">${sequence.join(" → ")}</div>
    <div class="grid">
      ${buttons.map(icon => `<button class="tile" data-icon="${icon}">${icon}</button>`).join("")}
    </div>
  `;

  document.querySelectorAll(".tile").forEach(tile => {
    tile.addEventListener("click", () => {
      if (tile.dataset.icon === sequence[index]) {
        index++;
        message.textContent = `Good. ${index}/${sequence.length}`;
        message.className = "message good";

        if (index === sequence.length) {
          completeLevel("Memory test passed 🧠");
        }
      } else {
        index = 0;
        fail("Wrong order. Start again.");
      }
    });
  });
}

function levelPatience() {
  canClickGreen = false;

  levelArea.innerHTML = `
    <h2>Level 5: Patience test</h2>
    <p>Wait until the button turns green. Do not click too early.</p>
    <button id="waitButton" class="big-button red">WAIT...</button>
  `;

  const waitButton = document.querySelector("#waitButton");

  waitButton.addEventListener("click", () => {
    if (canClickGreen) {
      completeLevel("Perfect timing. Definitely not a robot 🎯");
    } else {
      fail("Too early. Robots are impatient.");
    }
  });

  setTimeout(() => {
    canClickGreen = true;
    waitButton.textContent = "CLICK NOW!";
    waitButton.classList.remove("red");
    waitButton.classList.add("green");
  }, 1800);
}

function renderWin() {
  progress.style.width = "100%";
  levelArea.innerHTML = `
    <h2>Access granted 🎉</h2>
    <p>You passed all human tests.</p>
    <button id="restart" class="big-button">Play again</button>
  `;

  message.textContent = "Final result: probably human.";
  message.className = "message good";

  document.querySelector("#restart").addEventListener("click", () => {
    currentLevel = 0;
    renderLevel();
  });

  sprinkle();
}

function sprinkle() {
  const items = ["🎉", "⭐", "🚀", "✅", "🔥"];

  for (let i = 0; i < 24; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.textContent = items[Math.floor(Math.random() * items.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 3000);
  }
}

renderLevel();
