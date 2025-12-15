// la page d accueil   PAGE D’ACCUEIL 
 

// Formulaire 
const welcomeForm = document.getElementById("welcome-form");

if (welcomeForm) {
    welcomeForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("playerName").value;
        const rounds = document.getElementById("rounds").value;

        if (name.trim() === "") {
            alert("Veuillez entrer votre nom !");
            return;
        }

        localStorage.setItem("playerName", name);
        localStorage.setItem("totalRounds", rounds);

        window.location.href = "game.html";
    });
}


// la page de jeu

// voici les elements de la page
const greeting = document.getElementById("greeting");
const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");
const result = document.getElementById("result");
const loading = document.getElementById("loading");
const vsAnimation = document.getElementById("vsAnimation");


// pour les Score et manches
let playerName = localStorage.getItem("playerName");
let totalRounds = parseInt(localStorage.getItem("totalRounds"));
let round = 1;
let playerScore = 0;
let computerScore = 0;

// Afficher le message de bienvenue serais joli 
if (greeting) {
    greeting.textContent = "Bonjour " + playerName + " 👋";
    document.getElementById("totalRounds").textContent = totalRounds;
}

// Bouton "Commencer"
if (startBtn) {
    startBtn.addEventListener("click", () => {
        gameArea.style.display = "block";
        startBtn.style.display = "none";
    });
}


//    la logique du JEU
 

const choices = document.querySelectorAll(".choice");

if (choices) {
    choices.forEach(button => {
        button.addEventListener("click", () => {

            if (round > totalRounds) return;

            // Effets visuels
            result.textContent = "";
            loading.style.display = "block";
            // je vais mettre l'effet du VS 
        vsAnimation.classList.remove("vs-hidden");
        vsAnimation.classList.add("show");

            let playerChoice = button.dataset.choice;
            let options = ["pierre", "feuille", "ciseaux"];
            let computerChoice = options[Math.floor(Math.random() * 3)];

            // je vais faire attendre l'utilisateur un peu de Suspense de 2 secondes
            setTimeout(() => {

                loading.style.display = "none";

                let message = "";
                let emoji = "";

                // Résultat du duel
                if (playerChoice === computerChoice) {
                    message = "Égalité ! Vous avez tous choisi " + playerChoice;
                    emoji = "🤝";
                }
                else if (
                    (playerChoice === "pierre" && computerChoice === "ciseaux") ||
                    (playerChoice === "feuille" && computerChoice === "pierre") ||
                    (playerChoice === "ciseaux" && computerChoice === "feuille")
                ) {
                    message = "🎉 Vous avez gagné ! " + playerChoice + " bat " + computerChoice;
                    emoji = "🏆";
                    playerScore++;
                } else {
                    message = "😕 Vous avez perdu... " + computerChoice + " bat " + playerChoice;
                    emoji = "💀";
                    computerScore++;
                }

                // Affichage
                result.innerHTML = `<span class="big-emoji">${emoji}</span><br>${message}`;

                // Mise à jour du score
                document.getElementById("playerScore").textContent = playerScore;
                document.getElementById("computerScore").textContent = computerScore;

                // Passe à la manche suivante
                round++;
                document.getElementById("currentRound").textContent = round;

                // Si c'est fini
                if (round > totalRounds) {
                    endGame();
                }

            }, 2000);
        });
    });
}


// la fonction pour la fin et le retour a l'accueil 

function endGame() {
    let finalMessage = "";

    if (playerScore > computerScore) {
        finalMessage = "🎉 Bravo " + playerName + " ! Vous avez gagné le duel !";
    } else if (playerScore < computerScore) {
        finalMessage = "🤖 L'ordinateur vous a battu !";
    } else {
        finalMessage = "🤝 Match nul ! Quel beau combat !";
    }

    result.innerHTML = `<br><strong>${finalMessage}</strong>`;

    // Bouton retour
    document.getElementById("restartBtn").style.display = "block";
}

function returnHome() {
    window.location.href = "index.html";
}
