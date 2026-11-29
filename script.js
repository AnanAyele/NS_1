// ===================================
// CURIOSITY LAB - JAVASCRIPT
// ===================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");

    menuToggle.textContent =
        nav.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});


// 2. RANDOM SCIENCE FACTS

const facts = [
    "✨ You are made of atoms that were forged inside ancient stars!",
    "⚡ Lightning can heat the surrounding air hotter than the surface of the Sun!",
    "🌿 A teaspoon of healthy soil can contain thousands of tiny organisms!",
    "💎 Diamond and graphite are both made of carbon!",
    "🌊 Ice floats because frozen water is less dense than liquid water!",
    "🧬 Almost every cell in your body contains DNA!",
    "🌌 There are billions of galaxies in the observable universe!"
];

let factIndex = 0;

const factButton = document.getElementById("factButton");
const factBox = document.getElementById("factBox");

factButton.addEventListener("click", () => {

    factIndex = (factIndex + 1) % facts.length;

    factBox.textContent = facts[factIndex];

});


// 3. PHYSICS SPEED CALCULATOR

const distance = document.getElementById("distance");
const time = document.getElementById("time");

function calculateSpeed() {

    const d = Number(distance.value);
    const t = Number(time.value);

    const speed = d / t;

    document.getElementById("distanceValue").textContent =
        d + " m";

    document.getElementById("timeValue").textContent =
        t + " s";

    document.getElementById("speedResult").textContent =
        speed.toFixed(1) + " m/s";

    document.getElementById("speedDial").textContent =
        speed.toFixed(1);

}

distance.addEventListener("input", calculateSpeed);
time.addEventListener("input", calculateSpeed);

calculateSpeed();


// 4. BIOLOGY FOOD CHAIN

const foodDescriptions = {

    producer:
        "🌱 Grass is a PRODUCER. It uses sunlight to make its own food through photosynthesis.",

    primary:
        "🦗 The grasshopper is a PRIMARY CONSUMER. It gets energy by eating grass.",

    secondary:
        "🐸 The frog is a SECONDARY CONSUMER. It gets energy by eating the grasshopper.",

    tertiary:
        "🐍 The snake is a TERTIARY CONSUMER in this food chain. It gets energy by eating the frog."

};

const foodNodes = document.querySelectorAll(".food-node");

foodNodes.forEach(button => {

    button.addEventListener("click", () => {

        foodNodes.forEach(node => {
            node.classList.remove("selected");
        });

        button.classList.add("selected");

        const role = button.dataset.role;

        document.getElementById("foodInfo").textContent =
            foodDescriptions[role];

    });

});


// 5. CHEMISTRY WATER MOLECULE BUILDER

let atoms = [];

const atomButtons = document.querySelectorAll(".atom-button");

function updateMolecule() {

    const output = document.getElementById("moleculeOutput");

    const status = document.getElementById("atomStatus");

    output.innerHTML = "";

    if (atoms.length === 0) {

        output.textContent = "Add atoms to begin!";

    } else {

        atoms.forEach(atom => {

            const dot = document.createElement("span");

            dot.className = "atom-dot " + atom.toLowerCase();

            dot.textContent = atom;

            output.appendChild(dot);

        });

    }

    const hydrogenCount =
        atoms.filter(atom => atom === "H").length;

    const oxygenCount =
        atoms.filter(atom => atom === "O").length;

    status.textContent =
        `Your molecule: ${hydrogenCount} H · ${oxygenCount} O`;

    if (hydrogenCount === 2 && oxygenCount === 1) {

        status.textContent +=
            " — H₂O FORMED! Congratulations, chemist! 🧪";

    } else if (hydrogenCount > 2 || oxygenCount > 1) {

        status.textContent +=
            " — Not the water formula yet. Try resetting!";

    }

}

atomButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (atoms.length >= 6) {

            document.getElementById("atomStatus").textContent =
                "That's enough atoms! Reset and try again.";

            return;

        }

        atoms.push(button.dataset.atom);

        updateMolecule();

    });

});

document.getElementById("resetAtoms").addEventListener("click", () => {

    atoms = [];

    updateMolecule();

});


// 6. INTERACTIVE SCIENCE QUIZ

const questions = [

    {
        question: "Which branch studies living organisms?",

        options: [
            "Physics",
            "Biology",
            "Chemistry"
        ],

        answer: "Biology",

        explanation:
            "Biology is the branch of science that studies living organisms."
    },

    {
        question: "Which quantity describes distance travelled per unit of time?",

        options: [
            "Speed",
            "Mass",
            "Temperature"
        ],

        answer: "Speed",

        explanation:
            "Speed is calculated by dividing distance by time."
    },

    {
        question: "What is the chemical formula of water?",

        options: [
            "CO₂",
            "O₂",
            "H₂O"
        ],

        answer: "H₂O",

        explanation:
            "A water molecule contains two hydrogen atoms and one oxygen atom."
    }

];

let currentQuestion = 0;

let score = 0;

let answered = false;

const quizQuestion = document.getElementById("quizQuestion");

const quizOptions = document.getElementById("quizOptions");

const quizFeedback = document.getElementById("quizFeedback");

const quizNext = document.getElementById("quizNext");

const quizStep = document.getElementById("quizStep");

const quizProgress = document.getElementById("quizProgress");


// DISPLAY QUESTION

function showQuestion() {

    const question = questions[currentQuestion];

    answered = false;

    quizStep.textContent =
        `QUESTION ${currentQuestion + 1} / ${questions.length}`;

    quizProgress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    quizQuestion.textContent = question.question;

    quizFeedback.textContent = "";

    quizNext.disabled = true;

    quizNext.textContent =
        currentQuestion === questions.length - 1
            ? "See My Result →"
            : "Next Question →";

    quizOptions.innerHTML = "";

    question.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => {

            checkAnswer(button, option);

        });

        quizOptions.appendChild(button);

    });

}


// CHECK ANSWER

function checkAnswer(button, selectedAnswer) {

    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    const allButtons =
        quizOptions.querySelectorAll("button");

    allButtons.forEach(option => {

        option.disabled = true;

        if (option.textContent === question.answer) {

            option.classList.add("correct");

        }

    });

    if (selectedAnswer === question.answer) {

        score++;

        quizFeedback.textContent =
            "✓ Correct! " + question.explanation;

    } else {

        button.classList.add("wrong");

        quizFeedback.textContent =
            "✗ Not quite! " + question.explanation;

    }

    quizNext.disabled = false;

}


// NEXT QUESTION / RESULTS

quizNext.addEventListener("click", () => {

    if (!answered) return;

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResults();

    }

});


// SHOW FINAL SCORE

function showResults() {

    quizStep.textContent = "CHALLENGE COMPLETED!";

    quizProgress.style.width = "100%";

    quizQuestion.textContent =
        `You scored ${score} out of ${questions.length}!`;

    quizOptions.innerHTML = "";

    if (score === 3) {

        quizFeedback.textContent =
            "🏆 PERFECT SCORE! The science is strong with this one!";

    } else if (score === 2) {

        quizFeedback.textContent =
            "👏 Great work! You're becoming a science superstar!";

    } else {

        quizFeedback.textContent =
            "💡 Good start! Explore the website and try again!";

    }

    quizNext.textContent = "Try Again ↻";

    quizNext.disabled = false;

    quizNext.onclick = restartQuiz;

}


// RESTART QUIZ

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    quizNext.onclick = null;

    showQuestion();

}

showQuestion();


// 7. BACK TO TOP BUTTON

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backTop.classList.add("visible");

    } else {

        backTop.classList.remove("visible");

    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// 8. NAVIGATION ACTIVE LINK

const sections = document.querySelectorAll(
    "main > section[id]"
);

const navLinks = document.querySelectorAll("#nav a");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {

    observer.observe(section);

});


// ===================================
// END OF CURIOSITY LAB JAVASCRIPT
// ===================================