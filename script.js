// ===============================
// PLAYLIST MUSIK
// ===============================

// Catatan: Pastikan nama file di folder kamu persis dengan yang tertulis di sini.
// Jika file di foldermu bernama 'lagu happy birtday.mp3', sesuaikan penulisan filenya.
const playlist = [
    {
        title: "🎂 Happy Birthday",
        file: "lagu happy birtday.mp3" // Diperbaiki: Dihapus .mp4 di belakangnya
    },
    {
        title: "🫂 Lagu Semua Dirayakan",
        file: "lagu semua dirayakan.mp3"
    },
    {
        title: "❤️ Lagu Monokrom",
        file: "lagu monokrom.mp3"
    },
    {
        title: "♌ Lagu Teh Hijau",
        file: "lagu teh hijau.mp3"
    }
];

let currentSong = 0;

const music = document.getElementById("music");
const songTitle = document.getElementById("songTitle");


// ===============================
// LOAD LAGU
// ===============================

function loadSong() {
    if (!music) return;
    music.src = playlist[currentSong].file;

    if (songTitle) {
        songTitle.innerHTML = playlist[currentSong].title;
    }
}

// Jalankan lagu pertama setelah halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
    loadSong();
});


// ===============================
// PLAY & PAUSE MUSIK
// ===============================

function playMusic() {
    if (!music) return;
    
    // Memutar musik dengan penanganan error jika diblokir browser HP
    music.play().catch(error => {
        console.log("Autoplay dicegah oleh browser HP:", error);
    });
}

function pauseMusic() {
    if (music) {
        music.pause();
    }
}


// ===============================
// NEXT & PREVIOUS SONG
// ===============================

function nextSong() {
    currentSong++;
    if (currentSong >= playlist.length) {
        currentSong = 0;
    }
    loadSong();
    playMusic();
}

function previousSong() {
    currentSong--;
    if (currentSong < 0) {
        currentSong = playlist.length - 1;
    }
    loadSong();
    playMusic();
}


// Otomatis ganti lagu saat lagu selesai diputar
if (music) {
    music.addEventListener("ended", function () {
        nextSong();
    });
}


// ===============================
// BUKA KEJUTAN
// ===============================

function startBirthday() {
    const opening = document.getElementById("opening");
    if (opening) {
        opening.style.display = "none";
    }

    playMusic();
    typingText();
    createHeart(); // Menjalankan animasi hati jatuh saat kejutan dibuka
    fireworks();   // Menjalankan animasi kembang api
}


// ===============================
// EFEK TULISAN (TYPING EFFECT)
// ===============================

function typingText() {
    const text = "Semoga panjang umur, sehat selalu, bahagia setiap hari, semua impian Jihan dapat tercapai ❤️";
    let index = 0;
    const element = document.getElementById("typingText");

    if (!element) return;

    element.innerHTML = "";

    function write() {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            index++;
            setTimeout(write, 50);
        }
    }

    write();
}


// ===============================
// SURAT
// ===============================

function showLetter() {
    const letter = document.getElementById("letter");
    if (letter) {
        letter.classList.toggle("hidden");
    }
}


// ===============================
// HADIAH
// ===============================

function openGift() {
    const gift = document.getElementById("giftText");
    if (gift) {
        gift.classList.remove("hidden");
    }
}


// ===============================
// TIUP LILIN
// ===============================

function blowCandle() {
    const text = document.getElementById("candleText");
    if (text) {
        text.classList.remove("hidden");
    }
}


// ===============================
// COUNTDOWN
// ===============================

const birthdayDate = new Date("August 2, 2026 00:00:00").getTime();

setInterval(function () {
    const now = new Date().getTime();
    const distance = birthdayDate - now;

    if (distance > 0) {
        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minutesEl = document.getElementById("minutes");
        const secondsEl = document.getElementById("seconds");

        if (daysEl) daysEl.innerHTML = Math.floor(distance / (1000 * 60 * 60 * 24));
        if (hoursEl) hoursEl.innerHTML = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        if (minutesEl) minutesEl.innerHTML = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        if (secondsEl) secondsEl.innerHTML = Math.floor((distance % (1000 * 60)) / 1000);
    }
}, 1000);


// ===============================
// EFEK HATI JATUH
// ===============================

function createHeart() {
    setInterval(() => {
        let heart = document.createElement("div");
        heart.className = "falling-heart";
        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.top = "-20px";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 5) + "s";
        heart.style.pointerEvents = "none"; // Mencegah emojinya menghalangi sentuhan jari di HP
        heart.style.zIndex = "999";
        
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 500);
}


// ===============================
// KEMBANG API
// ===============================

function fireworks() {
    for (let i = 0; i < 15; i++) {
        let fire = document.createElement("div");
        fire.className = "firework";
        fire.innerHTML = "🎆";
        fire.style.position = "fixed";
        fire.style.left = Math.random() * 90 + "vw";
        fire.style.top = Math.random() * 70 + "vh";
        fire.style.pointerEvents = "none"; // Mencegah emojinya menghalangi sentuhan jari di HP
        fire.style.zIndex = "999";
        
        document.body.appendChild(fire);

        setTimeout(() => {
            fire.remove();
        }, 1000);
    }
}