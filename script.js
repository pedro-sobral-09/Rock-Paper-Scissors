// Variables of the first screen
const head = document.querySelector("head")
const containerGame = document.querySelector("#container");
const btnStart = document.querySelector("#btn-start");

// Variables of buttons game
let btnPlayerChoice;
let btnReset;

// Varibles of game logic
let playerChoice;
let computerChoice;
let playerScore = 0;
let computerScore = 0;

function createGameHTML(){
    return `<p id="computer-choice">You'll never beat me - Computer</p>
            <div id="player-choice">
                <button data-choice="0" class="btn-player-choice">🗿</button>
                <button data-choice="1" class="btn-player-choice">📄</button>
                <button data-choice="2" class="btn-player-choice">✂️</button>
            </div>
            <p id="winner">Play</p>
            <hr>
            <div id="score">
                <h2>Score</h2>
                <p id="player">Player: ${playerScore}</p>
                <p id="computer">Computer: ${computerScore}</p>
            </div>
            <hr>
            <button id="reset">Reset Game</button>`
}

function loadStyles(href){
    const link = document.createElement("link");
    link.href = href;
    link.rel = "stylesheet"
    document.head.appendChild(link);
}

function renderGameUI (){
    btnStart.remove();
    containerGame.insertAdjacentHTML("beforeEnd", createGameHTML());
    loadStyles("styles/game.css");
}

function main() {
    // button starts the game updating the UI
    btnStart.addEventListener("click", () => {
        renderGameUI();
    });
}

main();
