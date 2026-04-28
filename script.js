let step = 1;
let totalScore = 0;
let isMusicPlaying = true;

/* 🎯 Enhanced Questions with Love Level Scoring */
const questions = [
  {
    q: "واش كتبغيني؟ 😏",
    a: [
      { text: "نعم ❤️", score: 50 },
      { text: "بزاف 😍", score: 100 }
    ]
  },
  {
    q: "شحال عندنا مع بعضنا؟",
    a: [
      { text: "6 سنين ❤️", score: 80 },
      { text: "كتر 😏", score: 100 }
    ]
  },
{
    q: "شنو الحلم ديالك معايا؟ 💭",
    a: [
      { text: "نعيشو حياتنا بجوج ❤️", score: 100 },
      { text: "نسافرو ونعيشو مغامرات 🌍", score: 80 }
    ]
  },
  {
    q: "واش توحشتيني؟",
    a: [
      { text: "بزاف 💔", score: 70 },
      { text: "موت 😭", score: 100 }
    ]
  },
  {
    q: "واش غادي تبقاي معايا ديما؟ 😈",
    a: [
      { text: "نعم ❤️", score: 100 },
      { text: "لا 😏", score: 0, special: true }
    ]
  },
  {
    q: "شنو أجمل لحظة عشناها مع بعضنا؟",
    a: [
      { text: "يوم التعارف 💑", score: 70 },
      { text: "كل اللحظات مع ك 🌟", score: 100 }
    ]
  },
  {
    q: "كيفاش كتصفي الحب ديالي؟",
    a: [
      { text: "حب عادي 💕", score: 50 },
      { text: "حب ما تتوصفش 😍", score: 100 }
    ]
  },
  {
    q: "واش كتفكري فيا بزاف؟",
    a: [
      { text: "أحيانا ☺️", score: 40 },
      { text: "دايما وفي أحلامي 💭", score: 100 }
    ]
  },
  {
    q: "شنو أول حاجة بتفكري فيها على الصباح؟",
    a: [
      { text: "فيك أنت ❤️", score: 100 },
      { text: "الشغل والعيش 💼", score: 30 }
    ]
  },
  {
    q: "واش أنا حياتك؟",
    a: [
      { text: "نعم بزاف 💖", score: 100 },
      { text: "جزء منها ☺️", score: 60 }
    ]
  },
  {
    q: "كيفاش كتحسي معايا؟",
    a: [
      { text: "آمنة وسعيدة 😌", score: 80 },
      { text: "محبوبة وخصوصية 👑", score: 100 }
    ]
  },
  {
    q: "واش كتبغيني نقلبك ضحك دايما؟",
    a: [
      { text: "واه بزاف 😂", score: 90 },
      { text: "حتى الحزن معاك فيه جمال 🖤", score: 70 }
    ]
  },
  {
    q: "شنو الحاجة الوحيدة اللي بغيتيها منيي؟",
    a: [
      { text: "الحب والوفاء ❤️", score: 100 },
      { text: "المال والحياة الفاخرة 💎", score: 20 }
    ]
  },
  {
    q: "واش بتتخيلي حياتنا معاً في المستقبل؟",
    a: [
      { text: "نعم وحنا سعداء 😊", score: 100 },
      { text: "ربما 🤔", score: 50 }
    ]
  }
];

/* 🚀 Start Quiz */
const totalSteps = questions.length;
document.getElementById("totalSteps").innerText = totalSteps;

updateQuestion();

function next(score) {
  totalScore += score;
  step++;

  if (step > questions.length) {
    showFinalScore();
    return;
  }

  updateQuestion();
  updateProgressBar();
}

function updateQuestion() {
  let q = questions[step - 1];

  document.getElementById("question").innerText = q.q;
  document.getElementById("step").innerText = step;

  let answersHTML = "";

  q.a.forEach(ans => {
    if (ans.special) {
      // Special button that moves away
      answersHTML += `<button onmouseover="moveBtn(this)">${ans.text}</button>`;
    } else {
      answersHTML += `<button onclick="next(${ans.score})">${ans.text}</button>`;
    }
  });

  document.getElementById("answers").innerHTML = answersHTML;
}

function updateProgressBar() {
  const progress = (step / questions.length) * 100;
  document.getElementById("progressFill").style.width = progress + "%";
}

/* 😈 Button move */
function moveBtn(btn) {
  btn.style.position = "absolute";
  btn.style.top = (Math.random() * 200 + 50) + "px";
  btn.style.left = (Math.random() * 200 + 50) + "px";
  
  // If clicked anyway, score 0 and continue
  btn.onclick = function() {
    next(0);
  };
}

/* 📊 Final Score Calculation and Display */
function showFinalScore() {
  const maxScore = questions.reduce((sum, q) => sum + Math.max(...q.a.map(a => a.score)), 0);
  const percentage = (totalScore / maxScore) * 100;

  // Generate message based on score
  let message = "";
  let title = "";

  if (percentage >= 95) {
    message = "أنت ملك قلبي بالكامل 👑❤️<br>حبك لي ما يوصفش بالكلمات";
    title = "حب خالص خالص 💯";
  } else if (percentage >= 85) {
    message = "حبك عميق وحقيقي 😍<br>نتي نور حياتي وأمل قلبي";
    title = "حب جميل جداً 💕";
  } else if (percentage >= 75) {
    message = "حب كبير فقلبك ليا 💖<br>نتي غالية عندي بزاف";
    title = "حب قوي ومتين 💗";
  } else if (percentage >= 60) {
    message = "فيك حب حقيقي 💝<br>لكن في حاجات بقاو لكتشفيها";
    title = "حب متوسط ❤️";
  } else if (percentage >= 40) {
    message = "حب صغير لكن موجود 💓<br>ربما حب أكتر في المستقبل";
    title = "حب خفيف 💕";
  } else {
    message = "نتي مجرد تاضرح معايا 😏<br>يمكن الحب يجي من بعد";
    title = "حب قليل 😅";
  }

  // Hide quiz and show score
  document.querySelector(".quiz-container").innerHTML = `
    <div class="score-display">
      <h2 id="scoreTitle">${title}</h2>
      <div class="score-meter">
        <div id="scoreMeter" class="score-meter-fill" style="width: 0%"></div>
      </div>
      <p class="score-percentage">${Math.round(percentage)}%</p>
      <p class="score-message">${message}</p>
       <div class="final-love-content">
            <h1>❤️ نتي حياتي ❤️</h1>

            <p>
            نتي ماشي غير جواب فاختبار...<br><br>
            نتي أجمل صدفة فحياتي 💕<br>
            وكل لحظة معاك هي حياة بوحدها 🌹<br><br>

            إلا كان الحب عندو معنى... راه هو نتي ❤️<br>
            كنبغيك أكثر من أي حاجة فهاد الدنيا 😢💖<br><br>

            <b>ما نقدرش نتخيل حياتي بلا بيك...</b><br>
            ديما فقلبي... ديما معايا ❤️
            </p>

            <button onclick="restartQuiz()" class="restart-btn">
            نعاودو اللعبة 🔄
            </button>
        </div>
    </div>
  `;

  // Animate score meter fill
  setTimeout(() => {
    document.getElementById("scoreMeter").style.width = percentage + "%";
  }, 100);

  // Trigger more hearts
  triggerHeartBurst();
}

function restartQuiz() {
  step = 1;
  totalScore = 0;
  document.querySelector(".quiz-container").innerHTML = `
    <h1 id="question" class="question-title">واش كتبغيني؟ 😏</h1>
    <div id="answers" class="answers-grid"></div>
    <div class="progress-section">
      <div class="progress-bar">
        <div id="progressFill" class="progress-fill"></div>
      </div>
      <p class="progress-text">مرحلة <span id="step">1</span> / <span id="totalSteps">15</span></p>
    </div>
  `;
  document.getElementById("totalSteps").innerText = totalSteps;
  updateQuestion();
}

/* ❤️ Enhanced Hearts Animation */
setInterval(() => {
  createHeart();
}, 400);

function createHeart() {
  let heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 20 + 10) + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 5000);
}

function triggerHeartBurst() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => createHeart(), i * 50);
  }
}

/* 🎵 Timer */
const startDate = new Date("2019-01-01");

function updateTimer() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  document.getElementById("timer").innerText =
    `💖 دازو ${days} نهار و ${hours} ساعة و ${minutes} دقيقة وحنا مع بعضنا ❤️`;
}

setInterval(updateTimer, 1000);
updateTimer();

/* 📸 Slideshow with Online Images */
const slideImages = [
  "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
  
];

let slideIndex = 0;

setInterval(() => {
  slideIndex = (slideIndex + 1) % slideImages.length;
  document.getElementById("slide").src = slideImages[slideIndex];
  document.getElementById("slideNum").innerText = slideIndex + 1;
}, 4000);

/* 💌 Modal */
function openModal() {
  document.getElementById("modal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  document.body.style.overflow = "auto";
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById("modal");
  if (event.target === modal) {
    closeModal();
  }
};

/* 🔊 Music Toggle */
function toggleMusic() {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("musicToggle");

  if (isMusicPlaying) {
    audio.pause();
    btn.classList.add("muted");
    isMusicPlaying = false;
  } else {
    audio.play();
    btn.classList.remove("muted");
    isMusicPlaying = true;
  }
}

// Try to autoplay and handle user interaction
window.addEventListener('click', () => {
  const audio = document.getElementById("bgMusic");
  if (audio.paused && isMusicPlaying) {
    audio.play();
  }
});

// Set initial progress
updateProgressBar();
