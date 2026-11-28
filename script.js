document.addEventListener("DOMContentLoaded", () => {
    const userNameEl = document.getElementById("user-name");
    const userScoreEl = document.getElementById("user-score");
    const compScoreEl = document.getElementById("comp-score");
    const userNumberEl = document.getElementById("user-number");
    const compNumberEl = document.getElementById("comp-number");
    const generateBtn = document.getElementById("generate-btn");
    const statusMessageEl = document.getElementById("status-message");

    let userName = prompt("Введіть ваше ім'я:");
    while (!userName || userName.trim() === "") {
        userName = prompt("Ім'я не може бути порожнім! Введіть ваше ім'я:");
    }
    userNameEl.textContent = userName.trim();

    let userScore = 0;
    let compScore = 0;
    let isGameOver = false;

    generateBtn.addEventListener("click", () => {
        if (isGameOver) {
            userScore = 0;
            compScore = 0;
            isGameOver = false;
            userScoreEl.textContent = "0";
            compScoreEl.textContent = "0";
            userNumberEl.textContent = "-";
            compNumberEl.textContent = "-";
            statusMessageEl.textContent = "";
            generateBtn.textContent = "Generate";
            return;
        }

        const userNum = Math.floor(Math.random() * 10) + 1;
        const compNum = Math.floor(Math.random() * 10) + 1;

        userNumberEl.textContent = userNum;
        compNumberEl.textContent = compNum;

        if (userNum > compNum) {
            userScore++;
            userScoreEl.textContent = userScore;
            statusMessageEl.textContent = `Раунд за ${userNameEl.textContent}!`;
        } else if (compNum > userNum) {
            compScore++;
            compScoreEl.textContent = compScore;
            statusMessageEl.textContent = "Раунд за Computer!";
        } else {
            statusMessageEl.textContent = "Нічия!";
        }

        if (userScore === 3 || compScore === 3) {
            isGameOver = true;
            const winner = userScore === 3 ? userNameEl.textContent : "Computer";
            statusMessageEl.textContent = `Переміг ${winner}!`;
            generateBtn.textContent = "Play Again";
        }
    });
});