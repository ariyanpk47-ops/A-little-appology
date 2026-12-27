"use strict";

/* =========================================
   A LITTLE APOLOGY - COMPLETE JAVASCRIPT
========================================= */


/* 1. BACKGROUND STARS */

const stars = document.getElementById("stars");

for (let i = 0; i < 85; i++) {

    const star = document.createElement("div");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);

}


/* 2. SCREEN NAVIGATION */

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (!target) return;

    target.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* 3. ENVELOPE ANIMATION */

const envelope = document.getElementById("envelope");

document.getElementById("openLetterBtn").addEventListener("click", () => {

    envelope.style.animation = "none";
    envelope.style.transform = "scale(1.15)";

    document.querySelector(".envelope-flap").style.transform =
        "rotateX(180deg)";

    setTimeout(() => {
        showScreen("letter");
    }, 650);

});


/* 4. CONTINUE TO SIGNATURE */

document.getElementById("continueBtn").addEventListener("click", () => {

    showScreen("signature");

    requestAnimationFrame(() => {
        resizeCanvas();
    });

});


/* 5. SIGNATURE CANVAS */

const canvas = document.getElementById("signatureCanvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let hasSigned = false;

function resizeCanvas() {

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    // Preserve previous signature

    const previousImage = hasSigned
        ? canvas.toDataURL("image/png")
        : null;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.strokeStyle = "#65418a";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Restore previous drawing

    if (previousImage) {

        const image = new Image();

        image.onload = () => {
            ctx.drawImage(
                image,
                0,
                0,
                rect.width,
                rect.height
            );
        };

        image.src = previousImage;

    }

}


/* 6. RESPONSIVE CANVAS */

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        if (
            document.getElementById("signature")
                .classList.contains("active")
        ) {
            resizeCanvas();
        }

    }, 150);

});


/* 7. DRAW SIGNATURE */

function getPosition(event) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };

}

canvas.addEventListener("pointerdown", event => {

    drawing = true;

    canvas.setPointerCapture(event.pointerId);

    const position = getPosition(event);

    ctx.beginPath();

    ctx.moveTo(position.x, position.y);

});

canvas.addEventListener("pointermove", event => {

    if (!drawing) return;

    const position = getPosition(event);

    ctx.lineTo(position.x, position.y);

    ctx.stroke();

    hasSigned = true;

    document.getElementById("acceptBtn").disabled = false;

});

function stopDrawing() {

    drawing = false;

    ctx.beginPath();

}

canvas.addEventListener("pointerup", stopDrawing);

canvas.addEventListener("pointercancel", stopDrawing);

canvas.addEventListener("lostpointercapture", stopDrawing);


/* 8. CLEAR SIGNATURE */

function clearSignature() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hasSigned = false;

    document.getElementById("acceptBtn").disabled = true;

}

document.getElementById("clearSignatureBtn")
    .addEventListener("click", clearSignature);


/* 9. ACCEPT APOLOGY */

document.getElementById("acceptBtn").addEventListener("click", () => {

    if (!hasSigned) return;

    showScreen("celebration");

    launchConfetti();

});


/* 10. PARTY CONFETTI */

function launchConfetti() {

    const container = document.getElementById("confetti");

    container.innerHTML = "";

    const colors = [
        "#b48aff",
        "#f5a8d7",
        "#ffffff",
        "#e9d38a",
        "#9870dc",
        "#ffb7c5"
    ];

    for (let i = 0; i < 140; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.background =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 2 + "s";

        piece.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        container.appendChild(piece);

    }

}


/* 11. BACKGROUND ROMANTIC MUSIC */

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

let musicPlaying = false;

music.volume = 0.5;

musicButton.addEventListener("click", async () => {

    try {

        if (!musicPlaying) {

            await music.play();

            musicPlaying = true;
            musicLabel.textContent = "Music ON";
            musicButton.classList.add("playing");

        } else {

            music.pause();

            musicPlaying = false;
            musicLabel.textContent = "Music OFF";
            musicButton.classList.remove("playing");

        }

    } catch (error) {

        console.error("Audio error:", error);

        musicLabel.textContent = "Music Error";

    }

});

/* 12. REPLAY WEBSITE */

document.getElementById("replayBtn").addEventListener("click", () => {

    clearSignature();

    document.getElementById("confetti").innerHTML = "";

    document.querySelector(".envelope-flap").style.transform = "";

    envelope.style.animation = "";
    envelope.style.transform = "";

    showScreen("welcome");

});


/* 13. INITIAL SETUP */

document.getElementById("acceptBtn").disabled = true;

console.log("A Little Apology website loaded successfully 💜");