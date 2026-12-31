// ==============================
// كلمة المرور
// ==============================

const correctPassword = "27/7/2010";

const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const enterButton = document.getElementById("enterButton");

const mainContent = document.getElementById("mainContent");
const musicPlayer = document.getElementById("musicPlayer");

function enterWebsite() {
  if (passwordInput.value === correctPassword) {
    passwordScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    musicPlayer.classList.remove("hidden");

    document.body.style.overflowX = "hidden";

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    loadSong(currentSong);

    setTimeout(() => {
      revealObserver.observe(document.querySelectorAll(".reveal")[0]);
    }, 100);

  } else {
    passwordError.textContent = "كلمة السر مش صحيحة، حاولي تاني 💗";
    passwordInput.value = "";
    passwordInput.focus();
  }
}

enterButton.addEventListener("click", enterWebsite);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    enterWebsite();
  }
});


// ==============================
// ظهور الأقسام مع التمرير
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});


// ==============================
// قائمة الأغاني
// ==============================

const songs = [
  {
    title: "أورانج",
    artist: "حسين الجسمي",
    src: "music/اورانج.mp3"
  },
  {
    title: "سوا",
    artist: "بهاء سلطان",
    src: "music/سوا.mp3"
  },
  {
    title: "حبة جنة",
    artist: "شيرين عبدالوهاب",
    src: "music/حبه جنة.mp3"
  },
  {
    title: "مش حبيبي بس",
    artist: "أنغام",
    src: "music/مش حبيبي بس.mp3"
  }
];


// ==============================
// عناصر مشغل الموسيقى
// ==============================

const audio = document.getElementById("audio");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const musicTitle = document.getElementById("musicTitle");
const musicArtist = document.getElementById("musicArtist");

const vinyl = document.getElementById("vinyl");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

let currentSong = 0;


// ==============================
// تحميل الأغنية
// ==============================

function loadSong(index) {
  currentSong = index;

  const song = songs[currentSong];

  audio.pause();
  audio.src = song.src;
  audio.load();

  musicTitle.textContent = song.title;
  musicArtist.textContent = song.artist;

  playBtn.textContent = "▶";

  vinyl.classList.remove("playing");

  progress.value = 0;
  currentTime.textContent = "0:00";
  duration.textContent = "0:00";
}


// ==============================
// تشغيل وإيقاف
// ==============================

async function playSong() {
  try {
    await audio.play();

    playBtn.textContent = "Ⅱ";
    vinyl.classList.add("playing");

  } catch (error) {
    playBtn.textContent = "▶";
    vinyl.classList.remove("playing");
    musicArtist.textContent = "تعذر تشغيل الملف، راجعي اسمه ومكانه.";
  }
}

function pauseSong() {
  audio.pause();

  playBtn.textContent = "▶";
  vinyl.classList.remove("playing");
}

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    playSong();
  } else {
    pauseSong();
  }
});


// ==============================
// الأغنية التالية والسابقة
// ==============================

function nextSong() {
  currentSong++;

  if (currentSong >= songs.length) {
    currentSong = 0;
  }

  loadSong(currentSong);
  playSong();
}

function previousSong() {
  currentSong--;

  if (currentSong < 0) {
    currentSong = songs.length - 1;
  }

  loadSong(currentSong);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);


// ==============================
// تشغيل الأغنية التالية تلقائيًا
// ==============================

audio.addEventListener("ended", () => {
  nextSong();
});


// ==============================
// شريط تقدم الأغنية
// ==============================

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

audio.addEventListener("loadedmetadata", () => {
  duration.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }

  currentTime.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    audio.currentTime = (progress.value / 100) * audio.duration;
  }
});

audio.addEventListener("error", () => {
  if (audio.src) {
    musicArtist.textContent = "ملف الأغنية غير موجود، راجعي اسم الملف.";
  }
});