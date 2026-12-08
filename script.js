
const QUIZZES = {
    "Quiz My Ass": { file: "quizzes/quiz-questions.json", year: 2025 },
    "De Grote Mei Quiz": { file: "quizzes/quiz-questions2.json", year: 2025 },
    "De slimste mens van Eeregem": { file: "quizzes/quiz-questions3.json", year: 2025 },
    "Raak Quiz": { file: "quizzes/quiz-questions4.json", year: 2025 },
    "De Valier": { file: "quizzes/quiz-questions5.json", year: 2025 },
    "Levensvreugde Zomert": { file: "quizzes/quiz-questions6.json", year: 2025 },
    "Ne Vriejen Auvend": { file: "quizzes/quiz-questions7.json", year: 2025 },
    "De Lodderoeigen": { file: "quizzes/quiz-questions8.json", year: 2025 },
    "Trebor Seam": { file: "quizzes/quiz-questions9.json", year: 2025 },
    "Natuurpunt": { file: "quizzes/quiz-questions10.json", year: 2025 },
    "TRIVIMI": { file: "quizzes/quiz-questions11.json", year: 2026 },
    "Quiz N-VA": { file: "quizzes/quiz-questions12.json", year: 2026 },
    "Daatmet": { file: "quizzes/quiz-questions13.json", year: 2026 },
    "BCAT": { file: "quizzes/quiz-questions14.json", year: 2026 },
    "FC Dender": { file: "quizzes/quiz-questions15.json", year: 2026 },
    "BBC Vesting": { file: "quizzes/quiz-questions16.json", year: 2026 },
    "Greut & Groesj": { file: "quizzes/quiz-questions17.json", year: 2026 },
    "De slimste mens van Eeregem": { file: "quizzes/quiz-questions18.json", year: 2026 },
    "After Work Ninof": { file: "quizzes/quiz-questions19.json", year: 2026 },
    "Kom op tegen kanker quiz (ottoy)": { file: "quizzes/quiz-questions20.json", year: 2026 },
    "MPC Sint-Franciscus Quiz": { file: "quizzes/quiz-questions21.json", year: 2026 },
    "Ring Tv Quiz": { file: "quizzes/quiz-questions22.json", year: 2026 }
};

// Thema's die in Quizmasters Choice moeten verschijnen.
const QUIZMASTERS_CHOICE = ["Pasta","Cocktail","Zuilen","James Bond","Belgische teams"];

let questions = [];
let allQuestions = [];
let themeQuestions = [];
let current = 0;
let score = 0;
let selectedQuiz = null;
let selectedTheme = null;

const menu = document.getElementById("menu");
const quizDiv = document.getElementById("quiz");
const resultDiv = document.getElementById("result");
const questionText = document.getElementById("question-text");
const answersDiv = document.getElementById("answers");
const questionImage = document.getElementById("question-image");
const openInput = document.getElementById("open-input");
const submitOpen = document.getElementById("submit-open");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const progress = document.getElementById("progress");
const finalScore = document.getElementById("final-score");
const themeButtons = document.getElementById("theme-buttons");
const quizGroups = document.getElementById("quiz-groups");
const choiceButtons = document.getElementById("quizmaster-choice-buttons");
const returnBtn = document.getElementById("returnBtn");
const backBtn = document.getElementById("back-btn");

function getThemeIcon(theme) {
    const name = theme.toLowerCase();

    if (name.includes("natuur")) return "🌿";
    if (name.includes("dier")) return "🐾";
    if (name.includes("geschiedenis")) return "🕰️";
    if (name.includes("sport")) return "🏆";
    if (name.includes("muziek")) return "🎵";
    if (name.includes("film") || name.includes("show")) return "🎬";
    if (name.includes("wetenschap")) return "🔬";
    if (name.includes("geografie")) return "🌍";
    if (name.includes("it & games")) return "💻";
    if (name.includes("cultuur")) return "🎭";
    if (name.includes("gastronomie")) return "🍔";
    if (name.includes("kunst")) return "🎨";
    if (name.includes("politiek")) return "⚖️";
    if (name.includes("auto")) return "🚗";
    if (name.includes("taal")) return "📚";
    if (name.includes("ruimte")) return "🚀";
    if (name.includes("algemeen")) return "🧠";
    if (name.includes("boek") || name.includes("strip")) return "📖";
    if (name.includes("pasta")) return "🍝";
    if (name.includes("cocktail")) return "🍹";
    if (name.includes("zuilen")) return "🏛️";
    if (name.includes("james bond")) return "🤵";
    if (name.includes("belgische teams")) return "foto/belgie.png";
    return "📖";
}

function getAvailableThemes() {
    return [
        ...new Set(
            themeQuestions
                .map(question => question.Thema)
                .filter(Boolean)
        )
    ].sort((a, b) => a.localeCompare(b, "nl"));
}

function makeThemeRow(theme) {
    const row = document.createElement("div");
    row.className = "theme-choice-row";

    const button = document.createElement("button");
    button.className = "theme-button";

    const icon = document.createElement("span");
    
icon.className = "theme-icon";

const iconValue = getThemeIcon(theme);

if (iconValue.endsWith(".png")) {
    const img = document.createElement("img");
    img.src = iconValue;
    img.alt = "";
    img.className = "theme-icon-image";
    icon.appendChild(img);
} else {
    icon.textContent = iconValue;
}

icon.setAttribute("aria-hidden", "true");


    const label = document.createElement("span");
    label.className = "theme-label";
    label.textContent = theme;

    button.append(icon, label);
    button.addEventListener("click", () => startTheme(theme));

    row.appendChild(button);

    return row;
}

// Toon Pasta alleen in Quizmasters Choice.
// Andere thema's blijven onder Kies een thema staan.
function renderThemeSections() {
    if (!themeButtons || !choiceButtons) return;

    const allThemes = getAvailableThemes();

    const choiceThemes = QUIZMASTERS_CHOICE.filter(theme =>
        allThemes.includes(theme)
    );

    const regularThemes = allThemes.filter(theme =>
        !QUIZMASTERS_CHOICE.includes(theme)
    );

    themeButtons.innerHTML = "";
    choiceButtons.innerHTML = "";

    regularThemes.forEach(theme => {
        themeButtons.appendChild(makeThemeRow(theme));
    });

    if (choiceThemes.length === 0) {
        const empty = document.createElement("p");
        empty.className = "choice-empty";
        empty.textContent = "Er zijn momenteel geen thema's in Quizmasters Choice.";
        choiceButtons.appendChild(empty);
        return;
    }

    choiceThemes.forEach(theme => {
        choiceButtons.appendChild(makeThemeRow(theme));
    });
}

function renderQuizGroups() {
    if (!quizGroups) return;

    quizGroups.innerHTML = "";

    const groups = {};

    Object.keys(QUIZZES).forEach(name => {
        const year = QUIZZES[name].year || "Overige quizzen";

        if (!groups[year]) {
            groups[year] = [];
        }

        groups[year].push(name);
    });

    const years = Object.keys(groups).sort((a, b) => {
        if (a === "Overige quizzen") return 1;
        if (b === "Overige quizzen") return -1;

        return Number(a) - Number(b);
    });

    years.forEach(year => {
        const section = document.createElement("details");
        section.className = "year-section";
        section.open = false;

        const title = document.createElement("summary");
        title.textContent = year === "Overige quizzen"
            ? "📁 Overige quizzen"
            : `📅 Quizzen ${year}`;

        section.appendChild(title);

        const buttons = document.createElement("div");
        buttons.className = "year-quiz-buttons";

        groups[year].forEach(name => {
            const button = document.createElement("button");
            button.textContent = name.toUpperCase();
            button.addEventListener("click", () => startQuiz(name));

            buttons.appendChild(button);
        });

        section.appendChild(buttons);
        quizGroups.appendChild(section);
    });
}

function showMenu() {
    if (menu) menu.classList.remove("hidden");
    if (quizDiv) quizDiv.classList.add("hidden");
    if (resultDiv) resultDiv.classList.add("hidden");

    renderThemeSections();
}

async function startQuiz(name) {
    try {
        selectedQuiz = name;
        selectedTheme = null;

        const response = await fetch(QUIZZES[name].file);

        if (!response.ok) {
            throw new Error("Quiz kon niet geladen worden.");
        }

        const data = await response.json();

        allQuestions = data.questions || data;

        if (!Array.isArray(allQuestions) || allQuestions.length === 0) {
            throw new Error("Deze quiz bevat geen vragen.");
        }

        questions = shuffle(allQuestions).map(question => ({
            ...question,
            answers: Array.isArray(question.answers)
                ? shuffle([...question.answers])
                : []
        }));

        current = 0;
        score = 0;

        menu.classList.add("hidden");
        resultDiv.classList.add("hidden");
        quizDiv.classList.remove("hidden");

        showQuestion();
    } catch (error) {
        alert("Fout bij laden: " + error.message);
    }
}

function startTheme(theme) {
    selectedTheme = theme;
    selectedQuiz = null;

    questions = shuffle(
        themeQuestions.filter(question => question.Thema === theme)
    ).map(question => ({
        ...question,
        answers: Array.isArray(question.answers)
            ? shuffle([...question.answers])
            : []
    }));

    if (questions.length === 0) {
        alert("Geen vragen gevonden voor dit thema.");
        return;
    }

    current = 0;
    score = 0;

    menu.classList.add("hidden");
    quizDiv.classList.remove("hidden");
    resultDiv.classList.add("hidden");

    showQuestion();
}

function showQuestion() {
    const question = questions[current];

    feedback.textContent = "";
    answersDiv.innerHTML = "";

    nextBtn.classList.add("hidden");
    openInput.classList.add("hidden");
    submitOpen.classList.add("hidden");

    openInput.classList.remove("correct", "incorrect");

    questionText.textContent = question.question;
    progress.textContent = `Vraag ${current + 1} van ${questions.length}`;

    if (question.image) {
        questionImage.src = question.image;
        questionImage.classList.remove("hidden");
    } else {
        questionImage.removeAttribute("src");
        questionImage.classList.add("hidden");
    }

    if (!question.answers || question.answers.length === 0) {
        openInput.value = "";
        openInput.classList.remove("hidden");
        submitOpen.classList.remove("hidden");

        submitOpen.onclick = () => handleOpenSubmit(question);
    } else {
        question.answers.forEach(answer => {
            const button = document.createElement("button");

            button.className = "answer-btn";
            button.textContent = answer;

            button.addEventListener("click", () => {
                handleAnswer(question, answer, button);
            });

            answersDiv.appendChild(button);
        });
    }
}

function handleAnswer(question, answer, button) {
    const buttons = answersDiv.querySelectorAll("button");

    buttons.forEach(item => {
        item.disabled = true;
    });

    if (answer === question.correct) {
        score++;
        button.classList.add("correct");
        feedback.textContent = "✅ Correct!";
    } else {
        button.classList.add("incorrect");

        buttons.forEach(item => {
            if (item.textContent === question.correct) {
                item.classList.add("correct");
            }
        });

        feedback.textContent =
            "❌ Fout! Het juiste antwoord is: " + question.correct;
    }

    nextBtn.classList.remove("hidden");
}

function handleOpenSubmit(question) {
    const correctAnswers = Array.isArray(question.correct)
        ? question.correct.map(answer =>
            String(answer).toLowerCase().trim()
        )
        : [String(question.correct).toLowerCase().trim()];

    const userAnswer = openInput.value.toLowerCase().trim();

    if (correctAnswers.includes(userAnswer)) {
        score++;
        feedback.textContent = "✅ Correct!";
        openInput.classList.add("correct");
    } else {
        feedback.textContent =
            "❌ Fout! Correct antwoord: " +
            (Array.isArray(question.correct)
                ? question.correct.join(", ")
                : question.correct);

        openInput.classList.add("incorrect");
    }

    submitOpen.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    if (current + 1 < questions.length) {
        current++;
        showQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    quizDiv.classList.add("hidden");
    resultDiv.classList.remove("hidden");

    finalScore.textContent = `Score: ${score} / ${questions.length}`;
}

function shuffle(array) {
    return array
        .map(value => ({
            sort: Math.random(),
            value
        }))
        .sort((a, b) => a.sort - b.sort)
        .map(item => item.value);
}

nextBtn.onclick = nextQuestion;

if (backBtn) {
    backBtn.onclick = showMenu;
}

if (returnBtn) {
    returnBtn.onclick = showMenu;
}

renderQuizGroups();

async function loadThemes() {
    try {
        const response = await fetch("quizzes/alles.json");

        if (!response.ok) {
            throw new Error("Thema's konden niet geladen worden.");
        }

        const data = await response.json();

        themeQuestions = data.questions || data;

        renderThemeSections();
    } catch (error) {
        console.error("Fout bij laden van thema's:", error);
    }
}

loadThemes();
