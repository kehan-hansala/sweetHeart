const CORRECT_PASSCODE = "1234";
let enteredCode = "";

const dots = document.querySelectorAll(".dot");
const errorMsg = document.getElementById("error-msg");
const lockScreen = document.getElementById("lock-screen");
const popupScreen = document.getElementById("popup-screen");
const surpriseScreen = document.getElementById("surprise-screen");
const nopeBtn = document.getElementById("nope-btn");

function updateDots() {
    dots.forEach((dot, index) => {
        if (index < enteredCode.length) {
            dot.classList.add("filled");
        } else {
            dot.classList.remove("filled");
        }
    });
}

function enterDigit(digit) {
    if (enteredCode.length < 4) {
        enteredCode += digit;
        errorMsg.textContent = "";
        updateDots();

        if (enteredCode.length === 4) {
            checkPasscode();
        }
    }
}

function deleteDigit() {
    enteredCode = enteredCode.slice(0, -1);
    errorMsg.textContent = "";
    updateDots();
}

function clearCode() {
    enteredCode = "";
    errorMsg.textContent = "";
    updateDots();
}

function checkPasscode() {
    if (enteredCode === CORRECT_PASSCODE) {
        setTimeout(() => {
            transitionScreen(popupScreen, "Unlocking your surprise...", 1000);
        }, 180);
    } else {
        errorMsg.textContent = "Oops! Wrong code, try again!";
        lockScreen.classList.add("shake");

        setTimeout(() => {
            lockScreen.classList.remove("shake");
            enteredCode = "";
            updateDots();
        }, 500);
    }
}

function moveNopeButton() {
    // Make the "NOPE" button run away inside the viewport
    const x = Math.random() * 120 - 60;
    const y = Math.random() * 120 - 60;
    nopeBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function showSurprise() {
    setInterval(nextPhoto, 2500);
    popupScreen.classList.add("hidden");
    surpriseScreen.classList.remove("hidden");
}

const photos = [
    { src: "img5.jpg", caption: "Best moments with Kehan ✨" },
    { src: "img6.jpg", caption: "Good times & laughs 😄" },
    { src: "img4.jpg", caption: "Here's to more memories 🎉" }
];

let currentPhotoIndex = 0;
const albumImg = document.getElementById("album-img");
const albumCaption = document.getElementById("album-caption");
const albumDotsContainer = document.getElementById("album-dots");

function renderAlbumDots() {
    if (!albumDotsContainer) return;
    albumDotsContainer.innerHTML = "";
    photos.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = "album-dot" + (i === currentPhotoIndex ? " active" : "");
        dot.onclick = () => {
            currentPhotoIndex = i;
            updateAlbum();
        };
        albumDotsContainer.appendChild(dot);
    });
}

function updateAlbum() {
    if (!albumImg || photos.length === 0) return;
    const item = photos[currentPhotoIndex];
    albumImg.style.opacity = "0.2";
    setTimeout(() => {
        albumImg.src = item.src;
        albumImg.alt = item.caption;
        if (albumCaption) albumCaption.textContent = item.caption;
        albumImg.style.opacity = "1";
        renderAlbumDots();
    }, 120);
}

function nextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    updateAlbum();
}

function prevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    updateAlbum();
}

updateAlbum();

function launchConfetti(durationMs =7500, count = 750) {
    const container = document.createElement("div");
    container.className = "confetti-container";
    document.body.appendChild(container);

    const colors = ["#d6336c", "#ff8787", "#ffd43b", "#74c0fc", "#69db7c", "#da77f2"];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-piece";

        const size = 7 + Math.random() * 7;
        const left = Math.random() * 100;
        const delay = Math.random() * 1.4;
        const fallTime = 2.6 + Math.random() * 2.2;
        const drift = (Math.random() * 180 - 90).toFixed(0) + "px";
        const spin = (Math.random() > 0.5 ? 1 : -1) * (540 + Math.random() * 540) + "deg";

        piece.style.width = size + "px";
        piece.style.height = (size * (Math.random() > 0.5 ? 1.4 : 0.7)) + "px";
        piece.style.left = left + "%";
        piece.style.backgroundColor = colors[i % colors.length];
        piece.style.animationDuration = fallTime + "s";
        piece.style.animationDelay = delay + "s";
        piece.style.setProperty("--drift", drift);
        piece.style.setProperty("--spin", spin);

        if (Math.random() > 0.7) {
            piece.style.borderRadius = "50%";
        }

        container.appendChild(piece);
    }

    setTimeout(() => {
        container.remove();
    }, durationMs + 3000);
}

function showSurprise() {
    transitionScreen(surpriseScreen, "Baking sweety's cake...", 850, () => {
    popupScreen.classList.add("hidden");
    surpriseScreen.classList.remove("hidden");
    launchConfetti(7000, 800);
    });

    playBirthdayMusic();
        if (typeof currentPhotoIndex !== "undefined" && typeof updateAlbum === "function") {
            currentPhotoIndex = 0;
            updateAlbum();
        }
}

function resetExperience() {
    if (confettiIntervalId) {
        clearInterval(confettiIntervalId);
        confettiIntervalId = null;
    }
    const confettiContainer = document.querySelector(".confetti-container");
    if (confettiContainer) confettiContainer.remove();

    enteredCode = "";
    updateDots();
    errorMsg.textContent = "";
    transitionScreen(lockScreen, "Locking back up...", 500);
}

/* loader overlay functionality */
const pageLoader = document.getElementById("page-loader");
const loaderText = document.getElementById("loader-text");
let isTransitioning = false;

function transitionScreen(targetScreen, message = "Loading...", delayMs = 650, onComplete = null) {
    if (isTransitioning || !targetScreen) return;
    isTransitioning = true;

    if (loaderText) loaderText.textContent = message;
    if (pageLoader) pageLoader.classList.remove("hidden");

    setTimeout(() => {
        [lockScreen, popupScreen, surpriseScreen].forEach((screen) => {
            if (screen) screen.classList.add("hidden");
        });
        targetScreen.classList.remove("hidden");

        if (typeof onComplete === "function") {
            onComplete();
        }

        setTimeout(() => {
            if (pageLoader) pageLoader.classList.add("hidden");
            isTransitioning = false;
        }, 180);
    }, delayMs);
}

 /* bg music*/
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let isMusicMuted = false;

function playBirthdayMusic() {
    if (!bgMusic || isMusicMuted) return;
    bgMusic.volume = 0.45;
    bgMusic.play().catch(() => {
        // Autoplay blocked until next user gesture
    });
}

function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
        isMusicMuted = false;
        bgMusic.volume = 0.45;
        bgMusic.play().catch(() => {});
        if (musicToggle) musicToggle.textContent = "Music: ON 🔊";
    } else {
        bgMusic.pause();
        isMusicMuted = true;
        if (musicToggle) musicToggle.textContent = "Music: OFF 🔇";
    }
}