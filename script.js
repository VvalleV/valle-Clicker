// Code created with AI assistance in accordance with course guidelines on disclosing AI-generated code in a comment.

// 1. GAME DATA (Game state)
let score = 0;
let pointsPerClick = 1;

// Upgrade 1: Wayne Rooney (Past) -> +1 point per click
let upgradeCost = 10;
let upgradeLevel = 0;
const rooneyPower = 1;

// Upgrade 2: Bruno Fernandes (Present) -> +2 points per click
let upgrade2Cost = 50;
let upgrade2Level = 0;
const brunoPower = 2;

let messageTimeoutId = null;

// 2. DOM REFERENCES
const scoreDisplay = document.querySelector("#score");
const pointsPerClickDisplay = document.querySelector("#points-per-click");
const clickTarget = document.querySelector("#click-target");
const messageArea = document.querySelector("#message-area");

const upgradeCard = document.querySelector("#upgrade-card");
const upgradeCostDisplay = document.querySelector("#upgrade-cost");
const upgrade1LevelDisplay = document.querySelector("#upgrade-1-level");
const buyUpgradeBtn = document.querySelector("#buy-upgrade");

const upgradeCard2 = document.querySelector("#upgrade-card-2");
const upgrade2CostDisplay = document.querySelector("#upgrade-2-cost");
const upgrade2LevelDisplay = document.querySelector("#upgrade-2-level");
const buyUpgrade2Btn = document.querySelector("#buy-upgrade-2");

const startButton = document.querySelector("#start-button");

// Helper function to show a temporary message for 2000 ms (2 seconds)
function showMessage(text) {
  messageArea.textContent = text;
  if (messageTimeoutId) {
    clearTimeout(messageTimeoutId);
  }
  messageTimeoutId = setTimeout(function () {
    messageArea.textContent = "";
  }, 2000);
}

// 3. FUNCTION: updateDisplay
function updateDisplay() {
  scoreDisplay.textContent = score;
  pointsPerClickDisplay.textContent = pointsPerClick;

  upgradeCostDisplay.textContent = upgradeCost;
  upgrade1LevelDisplay.textContent = upgradeLevel;

  upgrade2CostDisplay.textContent = upgrade2Cost;
  upgrade2LevelDisplay.textContent = upgrade2Level;

  // Toggle .disabled class for Wayne Rooney upgrade
  if (score >= upgradeCost) {
    buyUpgradeBtn.classList.remove("disabled");
  } else {
    buyUpgradeBtn.classList.add("disabled");
  }

  // Toggle .disabled class for Bruno Fernandes upgrade
  if (score >= upgrade2Cost) {
    buyUpgrade2Btn.classList.remove("disabled");
  } else {
    buyUpgrade2Btn.classList.add("disabled");
  }
}

// 4. FUNCTION: handleClick
function handleClick() {
  score += pointsPerClick;
  updateDisplay();
  showMessage(`Glory, Glory Man United! +${pointsPerClick}`);
}

// 5. FUNCTION: buyUpgrade (Wayne Rooney - Past, +1 per click)
function buyUpgrade() {
  if (score >= upgradeCost) {
    score -= upgradeCost;
    upgradeLevel++;
    pointsPerClick += rooneyPower;
    upgradeCost = Math.floor(upgradeCost * 1.5);
    updateDisplay();
    showMessage(`Signed Wayne Rooney (Past)! +${rooneyPower} per click.`);
  } else {
    showMessage("Du har inte råd!");
  }
}

// 6. FUNCTION: buyUpgradeTwo (Bruno Fernandes - Present, +2 per click)
function buyUpgradeTwo() {
  if (score >= upgrade2Cost) {
    score -= upgrade2Cost;
    upgrade2Level++;
    pointsPerClick += brunoPower;
    upgrade2Cost = Math.floor(upgrade2Cost * 1.5);
    updateDisplay();
    showMessage(`Signed Bruno Fernandes (Present)! +${brunoPower} per click.`);
  } else {
    showMessage("Du har inte råd!");
  }
}

// Reset game state when clicking Start Game
function handleStartGame() {
  score = 0;
  pointsPerClick = 1;
  upgradeCost = 10;
  upgradeLevel = 0;
  upgrade2Cost = 50;
  upgrade2Level = 0;
  updateDisplay();
  showMessage("Kickoff at Old Trafford! Tap the ball to earn points!");
}

// 7. EVENT LISTENERS
clickTarget.addEventListener("click", handleClick);
buyUpgradeBtn.addEventListener("click", buyUpgrade);
buyUpgrade2Btn.addEventListener("click", buyUpgradeTwo);
startButton.addEventListener("click", handleStartGame);

// 8. INITIALIZE DISPLAY
updateDisplay();