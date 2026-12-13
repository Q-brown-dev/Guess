
const gameSequence = document.getElementById("computerResult");
const playerSequence = document.getElementById("PlayerResult");

const input = document.getElementById("input");
const form = document.getElementById("form");

const levelDisplay = document.getElementById("level");
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

let num;

let min = 1;
let max = 100;

let level = 1;


// Generate a random number
function generateRandomNumber() {

    num = Math.floor(Math.random() * max) + min;

}


// Check the player's guess
function playerNumber() {

    const inputedNumber = Number(input.value);

    playerSequence.textContent = `Your Guess: ${inputedNumber}`;

    return inputedNumber;

}


// Start the game
generateRandomNumber();


// Check the player's input
form.addEventListener("submit", (event) => {

    event.preventDefault();

    const guess = playerNumber();

    // Display the computer-generated number
    gameSequence.textContent = `Computer Number: ${num}`;

    // Check if the input is valid
    if (guess < min || guess > max) {

        message.textContent = "Enter a number between 1 and 100";

        return;

    }

    // If the player guesses correctly
    if (guess === num) {

        message.textContent = "Correct! You leveled up!";

        level++;

        levelDisplay.textContent = level;

        // Generate a new number for the next level
        generateRandomNumber();

        input.value = "";

    }

    // If the player's guess is too low
    else if (guess < num) {

        message.textContent = "Too low! Try again.";

    }

    // If the player's guess is too high
    else if (guess > num) {

        message.textContent = "Too high! Try again.";

    }

});


// Restart the game
restartButton.addEventListener("click", () => {

    level = 1;

    levelDisplay.textContent = level;

    input.value = "";

    playerSequence.textContent = "";

    message.textContent = "Game restarted! Good luck.";

    generateRandomNumber();

});
