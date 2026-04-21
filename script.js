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
const results = [["DRAW", "COMPUTER", "PLAYER"], ["PLAYER", "DRAW", "COMPUTER"], ["COMPUTER", "PLAYER", "DRAW"]];

function createGameHTML(){
    return `<h1>Rock Papel Scissors</h1>
            <hr>
            <p id="player-choice-display">Try your luck and win your opponent</p>
            <p id="computer-choice">You'll never beat me - Computer</p>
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
    containerGame.innerHTML = createGameHTML();
    loadStyles("styles/game.css");
}

function addEventToButtons(){
    btnPlayerChoice = document.querySelectorAll(".btn-player-choice");
    btnReset = document.querySelector("#reset");

    btnPlayerChoice.forEach((btn) => {
        btn.addEventListener("click", () => {
            handlePlayerChoice(btn.dataset.choice);
        });
    });

    btnReset.addEventListener("click", () => {
        resetGame();
    });
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    
    containerGame.innerHTML = createGameHTML();
    addEventToButtons()
}

function handlePlayerChoice(choice){
    computerChoice = setComputerChoice();
    playerChoice = choice;
    
    const winner = getWinner(playerChoice, computerChoice);
    
    handleScore(winner);
    renderResult(winner);
    gameOver();
}

function gameOver(){
    if (playerScore == 5 || computerScore == 5){
        btnPlayerChoice.forEach(btn => {
            btn.setAttribute("disabled", "disabled");
        });
        document.querySelector("#score").style.backgroundColor = `white`;
    }
}

function handleScore(winner) {
    if (winner == "COMPUTER"){
        computerScore++;
        updateContent("#computer", "Computer: ", computerScore);
    } else if (winner == "PLAYER"){
        playerScore++;
        updateContent("#player", "Player: ", playerScore);
    }
}

function renderResult(winner){
    updateContent("#winner", "Winner: ", winner);
    updateContent("#computer-choice", "Choice computer: ", numToEmoji(computerChoice));
    updateContent("#player-choice-display", "Your choice: ", numToEmoji(playerChoice));
}

function numToEmoji(num){
    if (num == 0){
        return `🗿`
    } else if (num == 1){
        return `📄`
    } else if (num == 2){
        return `✂️`
    }
}
function updateContent(selector, phrase, result){
    document.querySelector(selector).textContent = `${phrase} ${result}`;
}

function getWinner(player, computer){
    return results[player][computer];
}

function setComputerChoice(){
    return Math.floor(Math.random() * 3);
}

function main() {
    // button starts the game updating the UI
    btnStart.addEventListener("click", () => {
        renderGameUI();
        addEventToButtons();
    });
}

main();
