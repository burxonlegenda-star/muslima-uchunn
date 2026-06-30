// =========================
// JUST FOR YOU ❤️
// app.js (1-qism)
// =========================

// -------- SAVOLLAR --------

const questions = [

{
    question:"Bugun qayerga borishni xohlaysan? ❤️",
    options:[
        "🌳 Park",
        "☕ Kafe",
        "🎬 Kino",
        "🌅 Quyosh botishini tomosha qilish"
    ]
},

{
    question:"Qaysi faslni ko'proq yoqtirasan? 🌸",
    options:[
        "🌸 Bahor",
        "☀️ Yoz",
        "🍂 Kuz",
        "❄️ Qish"
    ]
},

{
    question:"Qaysi rang senga ko'proq yoqadi? 🎨",
    options:[
        "❤️ Qizil",
        "💙 Ko'k",
        "💜 Binafsha",
        "🩷 Pushti"
    ]
},

{
    question:"Bo'sh vaqtingda nima qilishni yoqtirasan? 😊",
    options:[
        "🎵 Musiqa tinglash",
        "🎬 Film ko'rish",
        "📚 Kitob o'qish",
        "🚶 Sayr qilish"
    ]
},

{
    question:"Seni eng ko'p nima qo'rqitadi? 😶",
    options:[
        "🕷️ Hasharotlar",
        "🌑 Qorong'ulik",
        "😔 Yaqin insonni yo'qotish",
        "😅 Balandlik"
    ]
},

{
    question:"Qaysi shirinlikni yaxshi ko'rasan? 🍰",
    options:[
        "🍫 Shokolad",
        "🍦 Muzqaymoq",
        "🍩 Donut",
        "🎂 Tort"
    ]
},

{
    question:"Qaysi ichimlikni tanlaysan? 🥤",
    options:[
        "☕ Kofe",
        "🍵 Choy",
        "🧃 Sharbat",
        "🥤 Cola"
    ]
},

{
    question:"Qaysi hayvonni yaxshi ko'rasan? 🐱",
    options:[
        "🐱 Mushuk",
        "🐶 Kuchuk",
        "🐰 Quyon",
        "🐼 Panda"
    ]
},

{
    question:"Qaysi davlatga sayohat qilishni xohlaysan? ✈️",
    options:[
        "🇹🇷 Turkiya",
        "🇯🇵 Yaponiya",
        "🇰🇷 Koreya",
        "🇫🇷 Fransiya"
    ]
},

{
    question:"Qaysi gulni ko'proq yoqtirasan? 🌹",
    options:[
        "🌹 Atirgul",
        "🌷 Lola",
        "🌼 Moychechak",
        "🌺 Liliya"
    ]
},

{
    question:"Qaysi film janrini yoqtirasan? 🎬",
    options:[
        "❤️ Romantik",
        "😂 Komediya",
        "😱 Horror",
        "🚀 Fantastika"
    ]
},

{
    question:"Qaysi faslda sayr qilish yoqadi? 🍃",
    options:[
        "🌸 Bahor",
        "☀️ Yoz",
        "🍂 Kuz",
        "❄️ Qish"
    ]
},

{
    question:"Qaysi taomni yaxshi ko'rasan? 🍕",
    options:[
        "🍕 Pizza",
        "🍔 Burger",
        "🍗 Lavash",
        "🍣 Sushi"
    ]
},

{
    question:"Qaysi meva yoqadi? 🍓",
    options:[
        "🍓 Qulupnay",
        "🍎 Olma",
        "🍌 Banan",
        "🥭 Mango"
    ]
},

{
    question:"Dam olish kunini qanday o'tkazishni xohlaysan? ☀️",
    options:[
        "🏠 Uyda",
        "🌳 Tashqarida",
        "🎬 Kino",
        "🛍️ Shopping"
    ]
},

{
    question:"Qaysi emoji seni ifodalaydi? 😄",
    options:[
        "😊",
        "🥰",
        "😂",
        "😎"
    ]
},

{
    question:"Menga qaysi laqabni qo'ygan bo'larding? ❤️",
    options:[
        "🥰 Asalim",
        "❤️ Jonim",
        "🐻 Ayiqcham",
        "🌸 Gulim"
    ]
},

{
    question:"Birga nima qilishni xohlaysan? 💕",
    options:[
        "🎬 Kino",
        "☕ Kafe",
        "🌅 Sayr",
        "🍕 Ovqat"
    ]
},

{
    question:"Menga aytmoqchi bo'lgan gaping bormi? 💌",
    options:[
        "❤️ Ha",
        "🥰 Juda ko'p",
        "😊 Keyin aytaman",
        "✍️ O'zim yozaman"
    ],
    allowCustom:true
},

{
    question:"Oxirgi savol ❤️",
    options:[
        "❤️ Seni qadrlayman",
        "🥰 Sen zo'rsan",
        "💖 Har doim yoningdaman",
        "🌹 Hammasi rost"
    ]
}

];

// ---------- ELEMENTLAR ----------

const startPage = document.getElementById("startPage");
const quizPage = document.getElementById("quizPage");
const resultPage = document.getElementById("resultPage");

const startBtn = document.getElementById("startBtn");
const nameInput = document.getElementById("name");

const hello = document.getElementById("hello");
const question = document.getElementById("question");
const answers = document.getElementById("answers");

const current = document.getElementById("current");
const total = document.getElementById("total");
const progressBar = document.getElementById("progressBar");

const prev = document.getElementById("prev");
const next = document.getElementById("next");

const customBox = document.getElementById("customBox");
const customAnswer = document.getElementById("customAnswer");

let currentQuestion = 0;
let selectedAnswers = [];

total.textContent = questions.length;
// =========================
// QUIZ LOGIC
// =========================

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    const name = nameInput.value.trim();

    if (name === "") {
        alert("❤️ismingni yoz.");
        return;
    }

    hello.innerHTML = `❤️ Salom, ${name}!`;

    startPage.classList.add("hidden");
    quizPage.classList.remove("hidden");

    loadQuestion();
}

function loadQuestion() {

    const q = questions[currentQuestion];

    current.textContent = currentQuestion + 1;

    question.innerHTML = q.question;

    progressBar.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    answers.innerHTML = "";

    if (q.allowCustom) {

        customBox.classList.remove("hidden");

    } else {

        customBox.classList.add("hidden");
        customAnswer.value = "";

    }

    q.options.forEach(option => {

        const btn = document.createElement("button");

        btn.className = "answer";

        btn.innerHTML = option;

        if (selectedAnswers[currentQuestion] === option) {
            btn.classList.add("active");
        }

        btn.onclick = () => {

            document
                .querySelectorAll(".answer")
                .forEach(item => item.classList.remove("active"));

            btn.classList.add("active");

            selectedAnswers[currentQuestion] = option;

        };

        answers.appendChild(btn);

    });

    prev.style.display =
        currentQuestion === 0 ? "none" : "inline-block";

    next.innerHTML =
        currentQuestion === questions.length - 1
            ? "❤️ Tugatish"
            : "Keyingi ➜";

}

next.addEventListener("click", () => {

    const q = questions[currentQuestion];

    if (q.allowCustom && customAnswer.value.trim() !== "") {

        selectedAnswers[currentQuestion] =
            customAnswer.value.trim();

    }

    if (!selectedAnswers[currentQuestion]) {

        alert("❤️ Iltimos, javob tanlang.");

        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    } else {

        showResult();

    }

});

prev.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;

        loadQuestion();

    }

});
function loadQuestion() {

    const q = questions[currentQuestion];

    current.textContent = currentQuestion + 1;

    question.innerHTML = q.question;

    progressBar.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    answers.innerHTML = "";

    customAnswer.value = "";

    q.options.forEach(option => {

        const btn = document.createElement("button");

        btn.className = "answer";

        btn.innerHTML = option;

        btn.onclick = function () {

            document.querySelectorAll(".answer")
            .forEach(item => item.classList.remove("active"));

            this.classList.add("active");

            selectedAnswers[currentQuestion] = option;

            customAnswer.value = "";

        };

        answers.appendChild(btn);

    });

}
next.addEventListener("click", () => {

    // Agar yozgan bo'lsa, yozgan javobi saqlanadi
    if (customAnswer.value.trim() !== "") {

        selectedAnswers[currentQuestion] =
            customAnswer.value.trim();

    }

    if (!selectedAnswers[currentQuestion]) {

        alert("Javobni tanlang yoki o'zingiz yozing.");

        return;

    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        loadQuestion();

    } else {

        showResult();

    }

});