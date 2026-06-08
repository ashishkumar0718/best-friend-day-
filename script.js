// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {
            document.getElementById("loader").style.display = "none";
        }, 1000);

    }, 3000);
});

// ===============================
// TYPING EFFECT
// ===============================

const text =
    "Ankush, thank you for being my brother, my teammate, and my best friend. ❤️";

let i = 0;

function typeWriter() {

    if (i < text.length) {

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter, 50);
    }
}

setTimeout(typeWriter, 3500);

// ===============================
// MUSIC BUTTON
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (!isPlaying) {

        music.play();

        musicBtn.innerHTML = "⏸ Pause Music";

        isPlaying = true;

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

        isPlaying = false;
    }
});

// ===============================
// FLOATING HEARTS
// ===============================

const heartsContainer =
    document.querySelector(".hearts-container");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 25 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 400);

// ===============================
// CELEBRATE BUTTON
// ===============================

const fireworksBtn =
    document.getElementById("fireworksBtn");

fireworksBtn.addEventListener("click", () => {

    startConfetti();

    alert(
        "🎉 Happy Best Friend Day Ankush! ❤️\n\nFrom Ashish"
    );

    setTimeout(() => {

        stopConfetti();

    }, 10000);

});

// ===============================
// SIMPLE CONFETTI SYSTEM
// ===============================

const canvas =
    document.getElementById("confetti");

const ctx =
    canvas.getContext("2d");

canvas.width =
    window.innerWidth;

canvas.height =
    window.innerHeight;

let confetti = [];

let animationId;

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;
}

window.addEventListener(
    "resize",
    resizeCanvas
);

function createConfetti() {

    confetti = [];

    for (let i = 0; i < 250; i++) {

        confetti.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height - canvas.height,

            r: Math.random() * 8 + 2,

            d: Math.random() * 250,

            color: `hsl(${Math.random() * 360},
                    100%,
                    50%)`,

            tilt: Math.random() * 10 - 10,

            tiltAngle: 0,

            tiltAngleIncrement:
                Math.random() * 0.07 + 0.05

        });
    }
}

function drawConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    confetti.forEach((c) => {

        ctx.beginPath();

        ctx.lineWidth = c.r;

        ctx.strokeStyle = c.color;

        ctx.moveTo(
            c.x + c.tilt + c.r / 2,
            c.y
        );

        ctx.lineTo(
            c.x + c.tilt,
            c.y + c.tilt + 10
        );

        ctx.stroke();
    });

    updateConfetti();

    animationId =
        requestAnimationFrame(
            drawConfetti
        );
}

function updateConfetti() {

    confetti.forEach((c) => {

        c.tiltAngle +=
            c.tiltAngleIncrement;

        c.y +=
            (Math.cos(c.d) + 3 + c.r / 2) / 2;

        c.x +=
            Math.sin(c.d);

        c.tilt =
            Math.sin(c.tiltAngle) * 15;

        if (c.y > canvas.height) {

            c.y = -20;

            c.x =
                Math.random() *
                canvas.width;
        }
    });
}

function startConfetti() {

    createConfetti();

    drawConfetti();
}

function stopConfetti() {

    cancelAnimationFrame(
        animationId
    );

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
}

// ===============================
// AUTO REVEAL ANIMATION
// ===============================

const cards =
    document.querySelectorAll(
        ".message-card, .memory-card, .stat-box, .final-card"
    );

const observer =
    new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0px)";
            }
        });

    }, {
        threshold: 0.2
    });

cards.forEach((card) => {

    card.style.opacity = "0";

    card.style.transform =
        "translateY(60px)";

    card.style.transition =
        "all 1s ease";

    observer.observe(card);
});

// ===============================
// WELCOME CELEBRATION
// ===============================

setTimeout(() => {

    startConfetti();

    setTimeout(() => {

        stopConfetti();

    }, 6000);

}, 4500);