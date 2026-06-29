const questionBank = [
  {
    question: "کدام عدد بزرگ‌تر است؟",
    options: ["۷٬۳۸۴٬۰۰۰٬۰۰۰", "۷٬۳۸۰٬۰۰۰٬۰۰۰", "۷٬۳۷۹٬۰۰۰٬۰۰۰", "۷٬۳۷۴٬۰۰۰٬۰۰۰"],
    answer: "۷٬۳۸۴٬۰۰۰٬۰۰۰",
    explanation: "هر چهار عدد ۷ میلیارد هستند؛ پس میلیون‌ها را مقایسه می‌کنیم. ۳۸۴ میلیون از بقیه بزرگ‌تر است."
  },
  {
    question: "قیمت یک خودرو ۲۹۵٬۰۰۰٬۰۰۰ ریال است. اگر در یک روز ۶۰ دستگاه فروخته شود، فروش روزانه چند ریال خواهد بود؟",
    options: ["۱۷٬۷۰۰٬۰۰۰٬۰۰۰", "۱۷٬۷۰۰٬۰۰۰", "۱٬۷۷۰٬۰۰۰٬۰۰۰", "۱۷۷٬۰۰۰٬۰۰۰٬۰۰۰"],
    answer: "۱۷٬۷۰۰٬۰۰۰٬۰۰۰",
    explanation: "۲۹۵٬۰۰۰٬۰۰۰ × ۶۰ = ۱۷٬۷۰۰٬۰۰۰٬۰۰۰ ریال."
  },
  {
    question: "کدام عدد به‌درستی نوشته شده است؟",
    options: ["۲۷۰٬۰۱۷٬۰۰۰", "۲۷۰٬۱۷۰٬۰۰۰", "۲۷٬۰۱۷٬۰۰۰", "۲۷۰٬۰۰۱٬۷۰۰"],
    answer: "۲۷۰٬۰۱۷٬۰۰۰",
    explanation: "۲۷۰ میلیون + ۱۷ هزار = ۲۷۰٬۰۱۷٬۰۰۰."
  },
  {
    question: "کدام عبارت درست است؟",
    options: ["۱۰ میلیون = یک میلیارد", "۱۰۰ میلیون = یک میلیارد", "۱۰۰۰ میلیون = یک میلیارد", "۱۰٬۰۰۰ میلیون = یک میلیارد"],
    answer: "۱۰۰۰ میلیون = یک میلیارد",
    explanation: "یک میلیارد برابر ۱۰۰۰ میلیون است."
  },
  {
    question: "کدام گزینه می‌تواند در جای خالی قرار گیرد؟ ۱٬۰۰۰٬۰۰۰٬۰۰۰ > ۹۰۰٬۰۰۰٬۰۰۰ + □",
    options: ["۵۰٬۰۰۰٬۰۰۰", "۱۰۰٬۰۰۰٬۰۰۰", "۱۵۰٬۰۰۰٬۰۰۰", "۲۰۰٬۰۰۰٬۰۰۰"],
    answer: "۵۰٬۰۰۰٬۰۰۰",
    explanation: "عدد جای خالی باید کمتر از ۱۰۰ میلیون باشد."
  },
  {
    question: "حاصل جمع ۲ ساعت و ۴۵ دقیقه با ۱ ساعت و ۳۰ دقیقه کدام است؟",
    options: ["۳ ساعت و ۷۵ دقیقه", "۴ ساعت و ۱۵ دقیقه", "۳ ساعت و ۱۵ دقیقه", "۴ ساعت و ۵ دقیقه"],
    answer: "۴ ساعت و ۱۵ دقیقه",
    explanation: "۴۵ + ۳۰ = ۷۵ دقیقه یعنی ۱ ساعت و ۱۵ دقیقه؛ پس پاسخ ۴ ساعت و ۱۵ دقیقه است."
  },
  {
    question: "حاصل تفریق ۵ ساعت و ۲۰ دقیقه از ۸ ساعت و ۱۰ دقیقه برابر است با:",
    options: ["۲ ساعت و ۵۰ دقیقه", "۳ ساعت و ۱۰ دقیقه", "۲ ساعت و ۴۰ دقیقه", "۳ ساعت و ۵۰ دقیقه"],
    answer: "۲ ساعت و ۵۰ دقیقه",
    explanation: "از ۸ ساعت و ۱۰ دقیقه، یک ساعت قرض می‌گیریم: ۷ ساعت و ۷۰ دقیقه منهای ۵ ساعت و ۲۰ دقیقه."
  },
  {
    question: "اگر ساعت ۸:۲۰ باشد و ۲ ساعت و ۵۰ دقیقه بگذرد، ساعت چند می‌شود؟",
    options: ["۱۰:۵۰", "۱۱:۱۰", "۱۱:۲۰", "۱۰:۱۰"],
    answer: "۱۱:۱۰",
    explanation: "۸:۲۰ + ۲ ساعت = ۱۰:۲۰ و با ۵۰ دقیقه می‌شود ۱۱:۱۰."
  },
  {
    question: "زمان اذان صبح ۵:۱۹ و زمان اذان ظهر ۱۲:۰۴ است. فاصله‌ی این دو زمان چقدر است؟",
    options: ["۶ ساعت و ۳۵ دقیقه", "۶ ساعت و ۵۵ دقیقه", "۶ ساعت و ۴۵ دقیقه", "۷ ساعت و ۴۵ دقیقه"],
    answer: "۶ ساعت و ۴۵ دقیقه",
    explanation: "اختلاف زمان ۵:۱۹ تا ۱۲:۰۴ برابر ۶ ساعت و ۴۵ دقیقه است."
  },
  {
    question: "حاصل جمع ۳ ساعت و ۱۲ دقیقه و ۲۸ ثانیه با ۸ ساعت و ۴۰ دقیقه و ۴۳ ثانیه کدام است؟",
    options: ["۱۱ ساعت و ۵۲ دقیقه و ۷۱ ثانیه", "۱۱ ساعت و ۵۳ دقیقه و ۱۱ ثانیه", "۱۰ ساعت و ۵۳ دقیقه و ۱۱ ثانیه", "۱۱ ساعت و ۵۲ دقیقه و ۱۱ ثانیه"],
    answer: "۱۱ ساعت و ۵۳ دقیقه و ۱۱ ثانیه",
    explanation: "۲۸ + ۴۳ = ۷۱ ثانیه، یعنی ۱ دقیقه و ۱۱ ثانیه."
  },
  {
    question: "هواپیما ساعت ۶:۱۰ صبح پرواز کرد و مدت پرواز ۱ ساعت و ۵ دقیقه بود. چه زمانی فرود آمد؟",
    options: ["۷:۰۵", "۷:۱۵", "۶:۷۵", "۸:۱۵"],
    answer: "۷:۱۵",
    explanation: "۶:۱۰ + ۱:۰۵ = ۷:۱۵."
  },
  {
    question: "طاها ساعت ۷:۱۰ به مدرسه رسید. اگر ۳۵ دقیقه در سرویس بوده باشد، چه زمانی سوار سرویس شده است؟",
    options: ["۶:۳۵", "۶:۴۵", "۶:۳۰", "۷:۴۵"],
    answer: "۶:۳۵",
    explanation: "۳۵ دقیقه از ۷:۱۰ کم می‌کنیم، می‌شود ۶:۳۵."
  },
  {
    question: "عدد ۱۲۰۰ گرم برابر است با:",
    options: ["۱۲ کیلوگرم", "۱ کیلوگرم و ۲۰۰ گرم", "۲ کیلوگرم و ۲۰۰ گرم", "۱ کیلوگرم و ۱۲۰ گرم"],
    answer: "۱ کیلوگرم و ۲۰۰ گرم",
    explanation: "هر ۱۰۰۰ گرم برابر ۱ کیلوگرم است."
  },
  {
    question: "جرم دو هندوانه ۵ کیلوگرم و ۵۰۰ گرم و ۴ کیلوگرم و ۷۰۰ گرم است. مجموع جرم آن‌ها چقدر است؟",
    options: ["۹ کیلوگرم و ۲۰۰ گرم", "۱۰ کیلوگرم و ۲۰۰ گرم", "۱۰ کیلوگرم و ۱۰۰ گرم", "۹ کیلوگرم و ۱۰۰۰ گرم"],
    answer: "۱۰ کیلوگرم و ۲۰۰ گرم",
    explanation: "۵۰۰ + ۷۰۰ = ۱۲۰۰ گرم یعنی ۱ کیلوگرم و ۲۰۰ گرم."
  },
  {
    question: "برای دوخت چادر ۴ متر و ۸۰ سانتی‌متر و برای مقنعه ۵۰ سانتی‌متر پارچه لازم است. چند متر پارچه باید خرید؟",
    options: ["۵ متر و ۲۰ سانتی‌متر", "۵ متر و ۳۰ سانتی‌متر", "۴ متر و ۱۳۰ سانتی‌متر", "۵ متر و ۸۰ سانتی‌متر"],
    answer: "۵ متر و ۳۰ سانتی‌متر",
    explanation: "۸۰ + ۵۰ = ۱۳۰ سانتی‌متر، یعنی ۱ متر و ۳۰ سانتی‌متر."
  },
  {
    question: "زهرا در ۲۷ مهر ۱۳۸۴ به دنیا آمد. ۸ سال و ۳ ماه و ۶ روز بعد، تاریخ جشن تکلیف او کدام است؟",
    options: ["۳ دی ۱۳۹۲", "۳ بهمن ۱۳۹۲", "۲۷ بهمن ۱۳۹۲", "۳ بهمن ۱۳۹۳"],
    answer: "۳ بهمن ۱۳۹۲",
    explanation: "با افزودن ۸ سال و ۳ ماه و ۶ روز، تاریخ ۳ بهمن ۱۳۹۲ به دست می‌آید."
  },
  {
    question: "فاصله‌ی دو خط راه‌آهن ۱۴۳۵ میلی‌متر است. این مقدار برابر است با:",
    options: ["۱ متر و ۴۳ سانتی‌متر و ۵ میلی‌متر", "۱۴ متر و ۳۵ میلی‌متر", "۱ متر و ۴۳۵ سانتی‌متر", "۱۴۳ سانتی‌متر و ۵۰ میلی‌متر"],
    answer: "۱ متر و ۴۳ سانتی‌متر و ۵ میلی‌متر",
    explanation: "۱۴۳۵ میلی‌متر = ۱ متر + ۴۳ سانتی‌متر + ۵ میلی‌متر."
  },
  {
    question: "اگر رضا ساعت ۱۵:۴۸ حرکت کند و ۲ دقیقه در راه باشد، چه زمانی می‌رسد؟",
    options: ["۱۵:۴۹", "۱۵:۵۰", "۱۵:۵۱", "۱۵:۵۲"],
    answer: "۱۵:۵۰",
    explanation: "۱۵:۴۸ + ۲ دقیقه = ۱۵:۵۰."
  },
  {
    question: "زنگ اول مدرسه ساعت ۷:۴۵ آغاز می‌شود. اگر مدت هر زنگ ۵۰ دقیقه باشد، پایان زنگ اول چه زمانی است؟",
    options: ["۸:۲۵", "۸:۳۵", "۸:۴۵", "۹:۳۵"],
    answer: "۸:۳۵",
    explanation: "۷:۴۵ + ۵۰ دقیقه = ۸:۳۵."
  },
  {
    question: "دو شبانه‌روز و ۸ ساعت بعد از ساعت ۹ شب دوشنبه، چه زمانی است؟",
    options: ["چهارشنبه ساعت ۵ بامداد", "پنجشنبه ساعت ۹ صبح", "پنجشنبه ساعت ۵ بامداد", "چهارشنبه ساعت ۵ بعدازظهر"],
    answer: "پنجشنبه ساعت ۵ بامداد",
    explanation: "دو شبانه‌روز بعد می‌شود چهارشنبه ۹ شب؛ ۸ ساعت بعد می‌شود پنجشنبه ۵ بامداد."
  },
  {
    question: "محیط شکل اول ۴ سانتی‌متر است و در هر شکل ۴ سانتی‌متر اضافه می‌شود. محیط شکل هشتم چند سانتی‌متر است؟",
    options: ["۲۸", "۳۰", "۳۲", "۳۶"],
    answer: "۳۲",
    explanation: "محیط = ۴ × شماره شکل، پس ۴ × ۸ = ۳۲."
  },
  {
    question: "شکل اول ۴ چوب‌کبریت دارد و هر شکل ۳ چوب‌کبریت بیشتر از شکل قبل دارد. شکل هشتم چند چوب‌کبریت دارد؟",
    options: ["۲۲", "۲۵", "۲۸", "۳۱"],
    answer: "۲۵",
    explanation: "تعداد چوب‌کبریت = ۱ + ۳ × شماره شکل، پس ۱ + ۳×۸ = ۲۵."
  },
  {
    question: "تعداد مربع‌های شکل‌ها ۱، ۴، ۹، ۱۶ است. شکل ششم چند مربع دارد؟",
    options: ["۳۰", "۳۲", "۳۶", "۴۰"],
    answer: "۳۶",
    explanation: "تعداد مربع‌ها = شماره شکل × شماره شکل، پس ۶ × ۶ = ۳۶."
  },
  {
    question: "تعداد مثلث‌های شکل‌ها ۱، ۳، ۶، ۱۰ است. شکل پنجم چند مثلث دارد؟",
    options: ["۱۴", "۱۵", "۱۶", "۱۸"],
    answer: "۱۵",
    explanation: "اختلاف‌ها ۲، ۳، ۴ هستند؛ اختلاف بعدی ۵ است. ۱۰ + ۵ = ۱۵."
  },
  {
    question: "تعداد چوب‌کبریت‌ها ۶، ۱۲، ۱۸، ۲۴ است. شکل دهم چند چوب‌کبریت دارد؟",
    options: ["۵۴", "۶۰", "۶۴", "۶۶"],
    answer: "۶۰",
    explanation: "تعداد چوب‌کبریت = ۶ × شماره شکل، پس ۶ × ۱۰ = ۶۰."
  },
  {
    question: "تعداد مثلث‌ها ۱، ۳، ۶، ۱۰ است. شکل ششم چند مثلث دارد؟",
    options: ["۱۸", "۲۰", "۲۱", "۲۲"],
    answer: "۲۱",
    explanation: "شکل پنجم ۱۵ است و اختلاف بعدی ۶ است؛ ۱۵ + ۶ = ۲۱."
  },
  {
    question: "تعداد مربع‌ها ۱، ۴، ۹، ۱۶ است. شکل هفتم چند مربع دارد؟",
    options: ["۴۲", "۴۵", "۴۹", "۵۶"],
    answer: "۴۹",
    explanation: "۷ × ۷ = ۴۹."
  },
  {
    question: "تعداد دایره‌های شکل اول ۵ است و در هر مرحله ۵ دایره اضافه می‌شود. شکل نهم چند دایره دارد؟",
    options: ["۴۰", "۴۵", "۵۰", "۵۵"],
    answer: "۴۵",
    explanation: "تعداد دایره‌ها = ۵ × شماره شکل، پس ۵ × ۹ = ۴۵."
  },
  {
    question: "محیط شکل‌ها ۵، ۹، ۱۳، ۱۷ سانتی‌متر است. محیط شکل هشتم چند سانتی‌متر است؟",
    options: ["۲۹", "۳۱", "۳۳", "۳۵"],
    answer: "۳۳",
    explanation: "محیط = ۱ + ۴ × شماره شکل، پس ۱ + ۴×۸ = ۳۳."
  },
  {
    question: "شکل اول ۷ چوب‌کبریت دارد و در هر مرحله ۲ چوب‌کبریت اضافه می‌شود. شکل دهم چند چوب‌کبریت دارد؟",
    options: ["۲۳", "۲۵", "۲۷", "۲۹"],
    answer: "۲۵",
    explanation: "تعداد چوب‌کبریت = ۵ + ۲ × شماره شکل، پس ۵ + ۲×۱۰ = ۲۵."
  },
  {
    question: "تعداد مربع‌ها ۲، ۵، ۱۰، ۱۷ است. شکل پنجم چند مربع دارد؟",
    options: ["۲۳", "۲۴", "۲۵", "۲۶"],
    answer: "۲۶",
    explanation: "اختلاف‌ها ۳، ۵، ۷ هستند؛ اختلاف بعدی ۹ است. ۱۷ + ۹ = ۲۶."
  },
  {
    question: "محیط شکل‌ها ۶، ۱۲، ۱۸، ۲۴ سانتی‌متر است. محیط شکل نهم چند سانتی‌متر است؟",
    options: ["۴۸", "۵۰", "۵۴", "۶۰"],
    answer: "۵۴",
    explanation: "محیط = ۶ × شماره شکل، پس ۶ × ۹ = ۵۴."
  },
  {
    question: "تعداد دایره‌ها ۴، ۸، ۱۲، ۱۶ است. شکل یازدهم چند دایره دارد؟",
    options: ["۴۰", "۴۴", "۴۸", "۵۲"],
    answer: "۴۴",
    explanation: "تعداد دایره‌ها = ۴ × شماره شکل، پس ۴ × ۱۱ = ۴۴."
  },
  {
    question: "تعداد مربع‌های شکل اول ۳ است و در هر مرحله ۴ مربع اضافه می‌شود. شکل هفتم چند مربع دارد؟",
    options: ["۲۳", "۲۵", "۲۷", "۳۱"],
    answer: "۲۷",
    explanation: "۳ + ۴ × ۶ = ۲۷."
  },
  {
    question: "تعداد چوب‌کبریت‌ها ۸، ۱۲، ۱۶، ۲۰ است. شکل دوازدهم چند چوب‌کبریت دارد؟",
    options: ["۴۴", "۴۸", "۵۲", "۵۶"],
    answer: "۵۲",
    explanation: "تعداد چوب‌کبریت = ۴ + ۴ × شماره شکل، پس ۴ + ۴×۱۲ = ۵۲."
  }
];

let selectedAvatar = "🦁";
let playerName = "";
let questions = [];
let current = 0;
let score = 0;
let hearts = 5;
let correctCount = 0;
let wrongCount = 0;

document.querySelectorAll(".avatar").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".avatar").forEach(a => a.classList.remove("active"));
    btn.classList.add("active");
    selectedAvatar = btn.textContent;
  });
});

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function startGame() {
  playerName = document.getElementById("studentName").value.trim();

  if (playerName === "") {
    alert("لطفاً نام دانش‌آموز را وارد کن.");
    return;
  }

  questions = shuffle([...questionBank]).slice(0, 15);

  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");
  document.getElementById("playerBox").textContent = selectedAvatar + " " + playerName;

  showQuestion();
}

function showQuestion() {
  if (current >= questions.length || hearts <= 0) {
    endGame();
    return;
  }

  const q = questions[current];

  document.getElementById("questionCounter").textContent = `سؤال ${current + 1} از ۱۵`;
  document.getElementById("questionText").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("feedback").className = "";
  document.getElementById("nextBtn").classList.add("hidden");

  document.getElementById("progressBar").style.width = `${(current / 15) * 100}%`;

  const optionsBox = document.getElementById("optionsBox");
  optionsBox.innerHTML = "";

  shuffle([...q.options]).forEach(option => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = option;
    btn.onclick = () => checkAnswer(btn, option);
    optionsBox.appendChild(btn);
  });
}

function checkAnswer(button, selected) {
  const q = questions[current];
  const allButtons = document.querySelectorAll(".option");

  allButtons.forEach(btn => btn.disabled = true);

  if (selected === q.answer) {
    score += 5;
    correctCount++;
    button.classList.add("correct");
    document.getElementById("feedback").className = "good";
    document.getElementById("feedback").textContent = randomGoodMessage() + "  +۵ امتیاز";
    playCorrectSound();
  } else {
    score -= 2;
    wrongCount++;
    hearts--;
    button.classList.add("wrong");

    allButtons.forEach(btn => {
      if (btn.textContent === q.answer) {
        btn.classList.add("correct");
      }
    });

    document.getElementById("feedback").className = "bad";
    document.getElementById("feedback").innerHTML =
      `❌ پاسخ درست: ${q.answer}<br>💡 ${q.explanation}<br>۲ امتیاز کم شد.`;

    playWrongSound();
  }

  document.getElementById("score").textContent = score;
  document.getElementById("hearts").textContent = "❤️".repeat(hearts) + "🤍".repeat(5 - hearts);
  document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
  current++;
  showQuestion();
}

function endGame() {
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("endScreen").classList.remove("hidden");

  let medal = "";
  let title = "";

  if (score >= 75) {
    medal = "👑";
    title = "تو قهرمان واقعی نبرد عددها هستی!";
  } else if (score >= 65) {
    medal = "🥇";
    title = "فوق‌العاده بودی! فقط یک قدم تا قهرمانی فاصله داری.";
  } else if (score >= 55) {
    medal = "🥈";
    title = "خیلی خوب بود! با کمی تمرین قوی‌تر می‌شوی.";
  } else if (score >= 45) {
    medal = "🥉";
    title = "خوب تلاش کردی، دفعه بعد بهتر خواهی شد.";
  } else {
    medal = "🌱";
    title = "تلاش تو ارزشمند است؛ دوباره بازی کن و قوی‌تر شو.";
  }

  if (wrongCount > 3) {
    title += " دفعه‌ی بعد دوباره بیا بازی کن تا اشتباهاتت کمتر شود.";
  }

  let best = Number(localStorage.getItem("battleBestScore") || 0);
  if (score > best) {
    best = score;
    localStorage.setItem("battleBestScore", best);
  }

  document.getElementById("finalMedal").textContent = medal;
  document.getElementById("finalTitle").textContent = title;
  document.getElementById("finalResult").innerHTML =
    `👤 ${selectedAvatar} ${playerName}<br>
     ⭐ امتیاز نهایی: ${score}<br>
     ✅ پاسخ درست: ${correctCount}<br>
     ❌ پاسخ اشتباه: ${wrongCount}<br>
     ❤️ قلب باقی‌مانده: ${hearts}`;

  document.getElementById("bestRecord").textContent = best;
}

function randomGoodMessage() {
  const messages = [
    "آفرین قهرمان!",
    "عالی بود!",
    "درست زدی!",
    "فوق‌العاده!",
    "تو یک عددنویس حرفه‌ای هستی!"
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function playCorrectSound() {
  const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg");
  audio.volume = 0.4;
  audio.play();
}

function playWrongSound() {
  const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/cartoon_boing.ogg");
  audio.volume = 0.4;
  audio.play();
}