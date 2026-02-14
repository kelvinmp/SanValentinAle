// Elements
const sobre = document.getElementById("sobre-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");


const letterContent = document.getElementById("letter-content");
const questionContent = document.getElementById("question-content");
const nextBtn = document.querySelector(".next-btn");

const bgMusic = document.getElementById("bg-music");

// Click Sobre

sobre.addEventListener("click", () => {
    sobre.style.display = "none";
    letter.style.display = "flex";

    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

sobre.addEventListener("click", () => {
    sobre.style.display = "none";
    letter.style.display = "flex";

    bgMusic.volume = 0.4; // suavecito 💕
    bgMusic.play();

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

// Botón de NO

noBtn.addEventListener("mouseover", () => {
    const min = 200;
    const max = 200;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// Cambia la línea del evento 'mouseover' por esta:
noBtn.addEventListener("touchstart", moveButton);
noBtn.addEventListener("mouseover", moveButton);

function moveButton() {
    const min = 50; // Distancia más corta para que no se salga de la pantalla del cel
    const max = 150;
    // ... resto de tu código de movimiento
}

yesBtn.addEventListener("click", () => {
    title.textContent = "Echooooo <3";

    catImg.src = "Ale.png";

    document.querySelector(".letter-window").classList.add("final");

    buttons.style.display = "none";

    finalText.style.display = "block";
});


nextBtn.addEventListener("click", () => {
    letterContent.style.display = "none";
    questionContent.style.display = "block";
});
