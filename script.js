let userScore = 0;
let compScore = 0;

function startGame() {
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");
}

function playGame(userChoice) {
    const choices = ["rock", "paper", "scissors"];
    const compChoice = choices[Math.floor(Math.random() * 3)];
    const resultText = document.getElementById("result");

    if (userChoice === compChoice) {
        resultText.innerText = "Draw! Both chose " + userChoice;
        resultText.style.color = "green";
    }
    else if (
        (userChoice === "rock" && compChoice === "scissors") ||
        (userChoice === "paper" && compChoice === "rock") ||
        (userChoice === "scissors" && compChoice === "paper")
    ) {
        userScore++;
        document.getElementById("userScore").innerText = userScore;
        resultText.innerText = "You Win! " + userChoice + " beats " + compChoice;
        resultText.style.color = "green";
        showConfetti();
    }
    else {
        compScore++;
        document.getElementById("compScore").innerText = compScore;
        resultText.innerText = "You Lose! " + compChoice + " beats " + userChoice;
        resultText.style.color = "red";
    }
}

function showConfetti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti-piece");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            `hsl(${Math.random() * 360}, 100%, 50%)`;

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 2000);
    }
}
