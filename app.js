const countries = [
  { name: "Австралия", capital: "Канберра", flag: "🇦🇺", region: "oceania" },
  { name: "Австрия", capital: "Вена", flag: "🇦🇹", region: "europe" },
  { name: "Азербайджан", capital: "Баку", flag: "🇦🇿", region: "asia" },
  { name: "Албания", capital: "Тирана", flag: "🇦🇱", region: "europe" },
  { name: "Алжир", capital: "Алжир", flag: "🇩🇿", region: "africa" },
  { name: "Ангола", capital: "Луанда", flag: "🇦🇴", region: "africa" },
  { name: "Аргентина", capital: "Буэнос-Айрес", flag: "🇦🇷", region: "americas" },
  { name: "Армения", capital: "Ереван", flag: "🇦🇲", region: "asia" },
  { name: "Бангладеш", capital: "Дакка", flag: "🇧🇩", region: "asia" },
  { name: "Беларусь", capital: "Минск", flag: "🇧🇾", region: "europe" },
  { name: "Бельгия", capital: "Брюссель", flag: "🇧🇪", region: "europe" },
  { name: "Болгария", capital: "София", flag: "🇧🇬", region: "europe" },
  { name: "Боливия", capital: "Сукре", flag: "🇧🇴", region: "americas" },
  { name: "Бразилия", capital: "Бразилиа", flag: "🇧🇷", region: "americas" },
  { name: "Великобритания", capital: "Лондон", flag: "🇬🇧", region: "europe" },
  { name: "Венгрия", capital: "Будапешт", flag: "🇭🇺", region: "europe" },
  { name: "Венесуэла", capital: "Каракас", flag: "🇻🇪", region: "americas" },
  { name: "Вьетнам", capital: "Ханой", flag: "🇻🇳", region: "asia" },
  { name: "Гаити", capital: "Порт-о-Пренс", flag: "🇭🇹", region: "americas" },
  { name: "Гана", capital: "Аккра", flag: "🇬🇭", region: "africa" },
  { name: "Гватемала", capital: "Гватемала", flag: "🇬🇹", region: "americas" },
  { name: "Германия", capital: "Берлин", flag: "🇩🇪", region: "europe" },
  { name: "Греция", capital: "Афины", flag: "🇬🇷", region: "europe" },
  { name: "Грузия", capital: "Тбилиси", flag: "🇬🇪", region: "asia" },
  { name: "Дания", capital: "Копенгаген", flag: "🇩🇰", region: "europe" },
  { name: "Доминикана", capital: "Санто-Доминго", flag: "🇩🇴", region: "americas" },
  { name: "Египет", capital: "Каир", flag: "🇪🇬", region: "africa" },
  { name: "Замбия", capital: "Лусака", flag: "🇿🇲", region: "africa" },
  { name: "Израиль", capital: "Иерусалим", flag: "🇮🇱", region: "asia" },
  { name: "Индия", capital: "Нью-Дели", flag: "🇮🇳", region: "asia" },
  { name: "Индонезия", capital: "Джакарта", flag: "🇮🇩", region: "asia" },
  { name: "Иордания", capital: "Амман", flag: "🇯🇴", region: "asia" },
  { name: "Ирак", capital: "Багдад", flag: "🇮🇶", region: "asia" },
  { name: "Иран", capital: "Тегеран", flag: "🇮🇷", region: "asia" },
  { name: "Ирландия", capital: "Дублин", flag: "🇮🇪", region: "europe" },
  { name: "Исландия", capital: "Рейкьявик", flag: "🇮🇸", region: "europe" },
  { name: "Испания", capital: "Мадрид", flag: "🇪🇸", region: "europe" },
  { name: "Италия", capital: "Рим", flag: "🇮🇹", region: "europe" },
  { name: "Казахстан", capital: "Астана", flag: "🇰🇿", region: "asia" },
  { name: "Камбоджа", capital: "Пномпень", flag: "🇰🇭", region: "asia" },
  { name: "Камерун", capital: "Яунде", flag: "🇨🇲", region: "africa" },
  { name: "Канада", capital: "Оттава", flag: "🇨🇦", region: "americas" },
  { name: "Катар", capital: "Доха", flag: "🇶🇦", region: "asia" },
  { name: "Кения", capital: "Найроби", flag: "🇰🇪", region: "africa" },
  { name: "Кипр", capital: "Никосия", flag: "🇨🇾", region: "europe" },
  { name: "Китай", capital: "Пекин", flag: "🇨🇳", region: "asia" },
  { name: "Колумбия", capital: "Богота", flag: "🇨🇴", region: "americas" },
  { name: "Коста-Рика", capital: "Сан-Хосе", flag: "🇨🇷", region: "americas" },
  { name: "Куба", capital: "Гавана", flag: "🇨🇺", region: "americas" },
  { name: "Кувейт", capital: "Эль-Кувейт", flag: "🇰🇼", region: "asia" },
  { name: "Лаос", capital: "Вьентьян", flag: "🇱🇦", region: "asia" },
  { name: "Латвия", capital: "Рига", flag: "🇱🇻", region: "europe" },
  { name: "Ливан", capital: "Бейрут", flag: "🇱🇧", region: "asia" },
  { name: "Ливия", capital: "Триполи", flag: "🇱🇾", region: "africa" },
  { name: "Литва", capital: "Вильнюс", flag: "🇱🇹", region: "europe" },
  { name: "Люксембург", capital: "Люксембург", flag: "🇱🇺", region: "europe" },
  { name: "Мадагаскар", capital: "Антананариву", flag: "🇲🇬", region: "africa" },
  { name: "Малайзия", capital: "Куала-Лумпур", flag: "🇲🇾", region: "asia" },
  { name: "Мали", capital: "Бамако", flag: "🇲🇱", region: "africa" },
  { name: "Мальта", capital: "Валлетта", flag: "🇲🇹", region: "europe" },
  { name: "Марокко", capital: "Рабат", flag: "🇲🇦", region: "africa" },
  { name: "Мексика", capital: "Мехико", flag: "🇲🇽", region: "americas" },
  { name: "Мозамбик", capital: "Мапуту", flag: "🇲🇿", region: "africa" },
  { name: "Молдова", capital: "Кишинёв", flag: "🇲🇩", region: "europe" },
  { name: "Монголия", capital: "Улан-Батор", flag: "🇲🇳", region: "asia" },
  { name: "Намибия", capital: "Виндхук", flag: "🇳🇦", region: "africa" },
  { name: "Нигерия", capital: "Абуджа", flag: "🇳🇬", region: "africa" },
  { name: "Нидерланды", capital: "Амстердам", flag: "🇳🇱", region: "europe" },
  { name: "Никарагуа", capital: "Манагуа", flag: "🇳🇮", region: "americas" },
  { name: "Новая Зеландия", capital: "Веллингтон", flag: "🇳🇿", region: "oceania" },
  { name: "Норвегия", capital: "Осло", flag: "🇳🇴", region: "europe" },
  { name: "ОАЭ", capital: "Абу-Даби", flag: "🇦🇪", region: "asia" },
  { name: "Пакистан", capital: "Исламабад", flag: "🇵🇰", region: "asia" },
  { name: "Панама", capital: "Панама", flag: "🇵🇦", region: "americas" },
  { name: "Парагвай", capital: "Асунсьон", flag: "🇵🇾", region: "americas" },
  { name: "Перу", capital: "Лима", flag: "🇵🇪", region: "americas" },
  { name: "Польша", capital: "Варшава", flag: "🇵🇱", region: "europe" },
  { name: "Португалия", capital: "Лиссабон", flag: "🇵🇹", region: "europe" },
  { name: "Республика Корея", capital: "Сеул", flag: "🇰🇷", region: "asia" },
  { name: "Россия", capital: "Москва", flag: "🇷🇺", region: "europe" },
  { name: "Румыния", capital: "Бухарест", flag: "🇷🇴", region: "europe" },
  { name: "Саудовская Аравия", capital: "Эр-Рияд", flag: "🇸🇦", region: "asia" },
  { name: "Северная Македония", capital: "Скопье", flag: "🇲🇰", region: "europe" },
  { name: "Сенегал", capital: "Дакар", flag: "🇸🇳", region: "africa" },
  { name: "Сербия", capital: "Белград", flag: "🇷🇸", region: "europe" },
  { name: "Сингапур", capital: "Сингапур", flag: "🇸🇬", region: "asia" },
  { name: "Словакия", capital: "Братислава", flag: "🇸🇰", region: "europe" },
  { name: "Словения", capital: "Любляна", flag: "🇸🇮", region: "europe" },
  { name: "США", capital: "Вашингтон", flag: "🇺🇸", region: "americas" },
  { name: "Таджикистан", capital: "Душанбе", flag: "🇹🇯", region: "asia" },
  { name: "Таиланд", capital: "Бангкок", flag: "🇹🇭", region: "asia" },
  { name: "Танзания", capital: "Додома", flag: "🇹🇿", region: "africa" },
  { name: "Тунис", capital: "Тунис", flag: "🇹🇳", region: "africa" },
  { name: "Туркменистан", capital: "Ашхабад", flag: "🇹🇲", region: "asia" },
  { name: "Турция", capital: "Анкара", flag: "🇹🇷", region: "asia" },
  { name: "Узбекистан", capital: "Ташкент", flag: "🇺🇿", region: "asia" },
  { name: "Украина", capital: "Киев", flag: "🇺🇦", region: "europe" },
  { name: "Уругвай", capital: "Монтевидео", flag: "🇺🇾", region: "americas" },
  { name: "Филиппины", capital: "Манила", flag: "🇵🇭", region: "asia" },
  { name: "Финляндия", capital: "Хельсинки", flag: "🇫🇮", region: "europe" },
  { name: "Франция", capital: "Париж", flag: "🇫🇷", region: "europe" },
  { name: "Хорватия", capital: "Загреб", flag: "🇭🇷", region: "europe" },
  { name: "Черногория", capital: "Подгорица", flag: "🇲🇪", region: "europe" },
  { name: "Чехия", capital: "Прага", flag: "🇨🇿", region: "europe" },
  { name: "Чили", capital: "Сантьяго", flag: "🇨🇱", region: "americas" },
  { name: "Швейцария", capital: "Берн", flag: "🇨🇭", region: "europe" },
  { name: "Швеция", capital: "Стокгольм", flag: "🇸🇪", region: "europe" },
  { name: "Шри-Ланка", capital: "Коломбо", flag: "🇱🇰", region: "asia" },
  { name: "Эквадор", capital: "Кито", flag: "🇪🇨", region: "americas" },
  { name: "Эстония", capital: "Таллин", flag: "🇪🇪", region: "europe" },
  { name: "Эфиопия", capital: "Аддис-Абеба", flag: "🇪🇹", region: "africa" },
  { name: "ЮАР", capital: "Претория", flag: "🇿🇦", region: "africa" },
  { name: "Япония", capital: "Токио", flag: "🇯🇵", region: "asia" }
];

const stats = {
  total: 0,
  correct: 0,
  streak: 0
};

let learnRegion = "all";
let learnIndex = 0;
let learnList = [...countries];
let quizType = "capital";
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const el = (id) => document.getElementById(id);

function loadStats() {
  const saved = localStorage.getItem("flagQuizStats");
  if (saved) {
    Object.assign(stats, JSON.parse(saved));
  }
  updateStatsView();
}

function saveStats() {
  localStorage.setItem("flagQuizStats", JSON.stringify(stats));
  updateStatsView();
}

function updateStatsView() {
  el("stat-total").textContent = stats.total;
  el("stat-correct").textContent = stats.correct;
  el("stat-percent").textContent = stats.total ? Math.round((stats.correct / stats.total) * 100) + "%" : "0%";
  el("stat-streak").textContent = stats.streak;
}

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getLearnList() {
  if (learnRegion === "all") return [...countries];
  return countries.filter((c) => c.region === learnRegion);
}

function renderLearnCard() {
  const c = learnList[learnIndex];
  el("learn-flag").textContent = c.flag;
  el("learn-country").textContent = c.name;
  el("learn-capital").textContent = c.capital;
}

function nextCard() {
  learnIndex = (learnIndex + 1) % learnList.length;
  renderLearnCard();
}

function prevCard() {
  learnIndex = (learnIndex - 1 + learnList.length) % learnList.length;
  renderLearnCard();
}

function switchView(view) {
  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.view === view));
  document.querySelectorAll(".view").forEach((v) => v.classList.toggle("view--active", v.id === `view-${view}`));
}

function startQuiz() {
  quizType = el("quiz-type").value;
  const list = learnRegion === "all" ? countries : countries.filter((c) => c.region === learnRegion);
  quizQuestions = shuffle(list).slice(0, Math.min(10, list.length));
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  el("quiz-game").hidden = false;
  renderQuizQuestion();
}

function getOptions(correct, getter, count = 4) {
  const correctValue = getter(correct);
  const pool = countries.filter((c) => getter(c) !== correctValue);
  const options = shuffle(pool).slice(0, count - 1).map(getter);
  options.push(correctValue);
  return shuffle(options);
}

function renderQuizQuestion() {
  quizAnswered = false;
  const q = quizQuestions[quizIndex];
  el("quiz-count").textContent = `${quizIndex + 1} / ${quizQuestions.length}`;
  el("quiz-score").textContent = `${quizScore} ✅`;
  el("quiz-feedback").textContent = "";
  el("quiz-feedback").className = "quiz-feedback";
  el("btn-next-quiz").hidden = true;
  el("quiz-options").innerHTML = "";

  if (quizType === "capital") {
    el("quiz-flag").textContent = q.flag;
    el("quiz-flag").hidden = false;
    el("quiz-text").textContent = `Столица ${q.name}?`;
    const options = getOptions(q, (c) => c.capital);
    options.forEach((opt) => addOption(opt, opt === q.capital));
  } else if (quizType === "country") {
    el("quiz-flag").textContent = q.flag;
    el("quiz-flag").hidden = false;
    el("quiz-text").textContent = "Какая это страна?";
    const options = getOptions(q, (c) => c.name);
    options.forEach((opt) => addOption(opt, opt === q.name));
  } else {
    el("quiz-flag").hidden = true;
    el("quiz-text").textContent = `Выберите флаг ${q.name}`;
    const options = getOptions(q, (c) => c.flag);
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.style.fontSize = "3rem";
      btn.style.textAlign = "center";
      btn.addEventListener("click", () => handleAnswer(btn, opt === q.flag));
      el("quiz-options").appendChild(btn);
    });
  }
}

function addOption(text, isCorrect) {
  const btn = document.createElement("button");
  btn.className = "quiz-option";
  btn.textContent = text;
  btn.addEventListener("click", () => handleAnswer(btn, isCorrect));
  el("quiz-options").appendChild(btn);
}

function handleAnswer(btn, isCorrect) {
  if (quizAnswered) return;
  quizAnswered = true;
  stats.total++;
  if (isCorrect) {
    quizScore++;
    stats.correct++;
    stats.streak++;
    btn.classList.add("correct");
    el("quiz-feedback").textContent = "Правильно! 🎉";
    el("quiz-feedback").classList.add("correct");
  } else {
    stats.streak = 0;
    btn.classList.add("wrong");
    const correctBtn = [...el("quiz-options").children].find((b) =>
      quizType === "flag" ? b.textContent === quizQuestions[quizIndex].flag : b.textContent === getCorrectValue()
    );
    if (correctBtn) correctBtn.classList.add("correct");
    el("quiz-feedback").textContent = `Неправильно. Правильный ответ: ${getCorrectAnswer()}`;
    el("quiz-feedback").classList.add("wrong");
  }
  document.querySelectorAll(".quiz-option").forEach((b) => b.classList.add("disabled"));
  el("quiz-score").textContent = `${quizScore} ✅`;
  saveStats();
  el("btn-next-quiz").hidden = false;
}

function getCorrectValue() {
  const q = quizQuestions[quizIndex];
  if (quizType === "capital") return q.capital;
  if (quizType === "country") return q.name;
  return q.flag;
}

function getCorrectAnswer() {
  const q = quizQuestions[quizIndex];
  if (quizType === "capital") return q.capital;
  if (quizType === "country") return q.name;
  return `${q.name} ${q.flag}`;
}

function nextQuizQuestion() {
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    renderQuizQuestion();
  } else {
    el("quiz-options").innerHTML = "";
    el("quiz-flag").hidden = true;
    el("quiz-text").textContent = `Викторина окончена! ${quizScore} из ${quizQuestions.length}`;
    el("quiz-feedback").textContent = quizScore === quizQuestions.length ? "Отличный результат! 🏆" : "Попробуйте ещё раз! 💪";
    el("quiz-feedback").className = "quiz-feedback correct";
    el("btn-next-quiz").hidden = true;
  }
}

function setupSwipe(element, onLeft, onRight) {
  let startX = 0;
  element.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  }, { passive: true });
  element.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) onLeft();
      else onRight();
    }
  }, { passive: true });
}

function setupInstall() {
  const installBtn = el("btn-install");
  const iosHint = el("ios-hint");
  let deferredPrompt = null;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  if (isStandalone) {
    el("install-card").hidden = true;
    return;
  }

  if (isIOS) {
    iosHint.hidden = false;
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      installBtn.hidden = true;
    }
    deferredPrompt = null;
  });
}

function init() {
  loadStats();
  learnList = getLearnList();
  renderLearnCard();
  setupInstall();

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      learnRegion = btn.dataset.mode;
      learnList = getLearnList();
      learnIndex = 0;
      renderLearnCard();
    });
  });

  el("btn-next").addEventListener("click", nextCard);
  el("btn-prev").addEventListener("click", prevCard);

  setupSwipe(el("learn-card"), nextCard, prevCard);

  el("btn-start-quiz").addEventListener("click", startQuiz);
  el("btn-next-quiz").addEventListener("click", nextQuizQuestion);

  el("btn-reset-stats").addEventListener("click", () => {
    if (confirm("Сбросить статистику?")) {
      stats.total = 0;
      stats.correct = 0;
      stats.streak = 0;
      saveStats();
    }
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}

init();
