// ---------- DATA LEVEL (10 level) ----------
const levels = [
  { clue: "Petunjuk: Hewan berkaki empat yang sering dijadikan peliharaan", answer: "kucing" },
  { clue: "Petunjuk: Benda yang digunakan untuk menulis di kertas", answer: "pensil" },
  { clue: "Petunjuk: Planet tempat manusia tinggal", answer: "bumi" },
  { clue: "Petunjuk: Benda untuk menerangi ruangan", answer: "lampu" },
  { clue: "Petunjuk: Ibukota Indonesia", answer: "jakarta" },
  { clue: "Petunjuk: Hewan laut yang memiliki delapan lengan", answer: "gurita" },
  { clue: "Petunjuk: Benda yang menunjukkan waktu", answer: "jam" },
  { clue: "Petunjuk: Alat untuk memotong kertas", answer: "gunting" },
  { clue: "Petunjuk: Warna langit saat cerah", answer: "biru" },
  { clue: "Petunjuk: Benda untuk menyimpan uang", answer: "dompet" }
];

const totalLevels = levels.length; // 10

// ---------- AMBIL LEVEL DARI URL ----------
const params = new URLSearchParams(window.location.search);
let level = parseInt(params.get("level")) || 1;
if (level < 1) level = 1;
if (level > totalLevels) level = totalLevels;

// ---------- UNLOCKED LEVEL (localStorage) ----------
let unlocked = parseInt(localStorage.getItem("unlockedLevel")) || 1;
if (unlocked < 1) unlocked = 1;

// jika buka level terkunci, redirect ke unlocked
if (level > unlocked) {
  alert("Level masih terkunci. Selesaikan level sebelumnya terlebih dahulu.");
  window.location.href = `guess-word.html?level=${unlocked}`;
}

// ---------- DOM ----------
const levelTitle = document.getElementById("level-title");
const clueEl = document.getElementById("clue");
const answerInput = document.getElementById("answerInput");
const checkBtn = document.getElementById("checkBtn");
const skipBtn = document.getElementById("skipBtn");
const timerDisplay = document.getElementById("timerDisplay");
const levelButtons = document.getElementById("levelButtons");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

// ---------- TAMPILKAN LEVEL & PETUNJUK ----------
function renderLevel() {
  levelTitle.innerText = `Level ${level}`;
  clueEl.innerText = levels[level - 1].clue;
  answerInput.value = "";
  updateProgress(level);
  renderLevelButtons();
}
renderLevel();

// ---------- TIMER PER LEVEL (30 detik) ----------
let timeLeft = 30;
let timerInterval;
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 30;
  timerDisplay.innerText = `Waktu: ${timeLeft} detik`;
  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.innerText = `Waktu: ${timeLeft} detik`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      alert("Waktu habis! Ulangi level ini.");
      window.location.href = `guess-word.html?level=${level}`;
    }
  }, 1000);
}
startTimer();

// ---------- UPDATE PROGRESS (10% per level) ----------
function updateProgress(curLevel) {
  // progress = curLevel * 10 (Level1 -> 10% ... Level10 -> 100%)
  let progress = Math.round((curLevel / totalLevels) * 100);
  if (progress < 0) progress = 0;
  if (progress > 100) progress = 100;
  progressBar.style.width = progress + "%";
  progressText.innerText = `Kemajuan: ${progress}%`;
}

// ---------- RENDER TOMBOL LEVEL (terkunci/unlocked) ----------
function renderLevelButtons(){
  levelButtons.innerHTML = "";
  for (let i=1;i<=totalLevels;i++){
    const btn = document.createElement("button");
    btn.className = "btn small";
    if (i <= unlocked) {
      btn.classList.add(i === level ? "active" : "opened");
      btn.innerText = `Level ${i}` + (i < level ? " ✓" : "");
      btn.onclick = () => {
        level = i;
        renderLevel();
        clearInterval(timerInterval);
        startTimer();
      };
    } else {
      btn.classList.add("locked");
      btn.innerText = `🔒 Level ${i}`;
      btn.disabled = true;
    }
    levelButtons.appendChild(btn);
  }
}

// ---------- CEK JAWABAN ----------
checkBtn.addEventListener("click", function(){
  const user = answerInput.value.trim().toLowerCase();
  const correct = levels[level - 1].answer.toLowerCase();
  if (!user) { alert("Masukkan jawaban terlebih dahulu."); return; }

  if (user === correct) {
    clearInterval(timerInterval);
    // unlock next
    if (level + 1 > unlocked && level < totalLevels) {
      unlocked = level + 1;
      localStorage.setItem("unlockedLevel", unlocked);
    }
    // jika level terakhir selesai
    if (level === totalLevels) {
      updateProgress(totalLevels);
      alert("Selamat! Kamu telah menyelesaikan semua level 🎉");
      // simpan skor ke server (score = totalLevels)
      saveScorePrompt();
      return;
    }
    alert("Benar! Lanjut ke level berikutnya.");
    level++;
    renderLevel();
    startTimer();
  } else {
    alert("Jawaban salah! Kamu tidak bisa lanjut.");
  }
});

// ---------- LEWATI (DILARANG) ----------
skipBtn.addEventListener("click", function(){
  alert("Tidak bisa melewati level! Jawab dulu dengan benar.");
});

// ---------- SIMPAN SKOR (POST ke save-score.php) ----------
function saveScorePrompt(){
  const name = prompt("Masukkan namamu untuk leaderboard:", "Player");
  if (!name) {
    alert("Nama tidak dimasukkan. Skor tidak tersimpan.");
    return;
  }
  const data = `name=${encodeURIComponent(name)}&score=${totalLevels}`;
  fetch('save-score.php', {
    method:'POST',
    headers:{'Content-Type':'application/x-www-form-urlencoded'},
    body: data
  })
  .then(res => res.text())
  .then(txt => {
    alert(txt);
    window.location.href = "leaderboard.php";
  })
  .catch(err => {
    alert("Gagal menyimpan skor: " + err);
  });
}
