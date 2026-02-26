const containerEl = document.querySelector(".container");
const btnPlayEl = document.querySelector(".btn_again");
const btnChckEl = document.querySelector(".btn_check");
const hideNumEl = document.querySelector(".hide_num");
const msgEl = document.querySelector(".message");
const inputNumEl = document.querySelector(".input_number");
const scoreEl = document.querySelector(".current_score");
const highScoreEl = document.querySelector(".high_score");

const generateNumber = () => Math.trunc(Math.random() * 50) + 1;

let secretNum = generateNumber();
let score = 20;
let highScore = 0;

const displayMessage = message => {
    msgEl.textContent = message;
};

btnChckEl.addEventListener("click", () => {

    const guess = Number(inputNumEl.value);

    if (inputNumEl.value === "") {
        displayMessage("Please Enter a Number :(");
        return;
    }

    if (guess === secretNum) {

        displayMessage(`Congratulations! ${guess} is Correct 🎉`);
        hideNumEl.textContent = secretNum;
        hideNumEl.style.width = "50%";
        containerEl.style.backgroundColor = "#60b347";
        btnChckEl.disabled = true;

        if (score > highScore) {
            highScore = score;
            highScoreEl.textContent = highScore;
        }

    } else {

        if (score > 1) {

            displayMessage(
                guess > secretNum
                    ? `You have entered ${guess} which is High!`
                    : `You have entered ${guess} which is Low!`
            );

            score--;
            scoreEl.textContent = score;

        } else {

            displayMessage("You've Lost the Game 😢");
            scoreEl.textContent = 0;
            containerEl.style.backgroundColor = "#e63946";
            btnChckEl.disabled = true;
        }
    }

    inputNumEl.value = "";
});

btnPlayEl.addEventListener("click", () => {

    score = 20;
    secretNum = generateNumber();

    scoreEl.textContent = score;
    hideNumEl.textContent = "?";
    hideNumEl.style.width = "25%";
    containerEl.style.backgroundColor = "#ddd";

    inputNumEl.value = "";
    btnChckEl.disabled = false;

    displayMessage("Start Guessing.....");
});