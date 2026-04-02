// 1. Questions ka data
var questions = [
    { q: "Which of the following keywords is used to declare a variable in JavaScript?", a: ["var", "let", "const" , "declare"], correct: 0 },
    { q: "Which of the following definitions best describes a string?", a: ["A sequence of digits", "A  sequence of emoticons", "A sequence of Boolean values" , "A sequence of textual characters"], correct: 3 },
    { q: "How do you write a single-line comment in JavaScript?", a: ["//", "/* */", "#"], correct: 0 },
    { q: "Which method is used to add elements to the end of an array?", a: ["push()", "append()", "shift()" , "pop()"], correct: 0 },
    { q: "Which method converts a string to uppercase?", a: ["toUpperCase()", "uppercase()", "toString()" , "changeCase()"], correct: 0 },
    { q: "What is the result of 3 + '3' in JavaScript?", a: ["6", "33", "undefined" , "error"], correct: 1 },
    { q: "Which method is used to remove the last element from an array?", a: ["pop()", "remove()", "delete()" , "splice()"], correct: 0 },
    { q: "What is the purpose of the parseInt() function?", a: ["To round a number", "To convert a string to an integer", "To check if a value is an integer" , "To parse JSON data"], correct: 1 },
    { q: "How do you create a new object in JavaScript?", a: ["let obj = {};", "let obj = new Object();", "let obj = Object.create(null);" , "All of the above"], correct: 3 },
    { q: "What is the purpose of the return statement?", a: ["To end a function", "To return a value from a function", "To break out of a loop" , "Both A and B are correct"], correct: 3 }
];

var currentIdx = 0;
var userAnswers = new Array(questions.length).fill(null);

// LOGIN LOGIC (index.html)
function handleLogin() {
    var name = document.getElementById('username').value;
    var email = document.getElementById('useremail').value;

    if (name == "" || email == "") {
        Swal.fire("Error", "Pehle fields fill karein!", "error");
    } else {
        localStorage.setItem("quiz_user", name);
        window.location.href = "quiz.html";
    }
}

// QUIZ START LOGIC (quiz.html load hone par)
function initQuiz() {
    var savedName = localStorage.getItem("quiz_user");
    if (!savedName) {
        window.location.href = "index.html";
        return;
    }
    document.getElementById('display-name').innerText = "Hi, " + savedName;
    loadQuestion();
}

// QUESTION LOAD LOGIC
function loadQuestion() {
    var data = questions[currentIdx];
    document.getElementById('question-text').innerText = data.q;
    document.getElementById('q-number').innerText = "Question " + (currentIdx + 1) + " of " + questions.length;

    // Progress bar update
    var progress = ((currentIdx + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + "%";

    // Options dikhana
    var container = document.getElementById('options-container');
    container.innerHTML = "";

    data.a.forEach(function (opt, index) {
        var btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = "option-btn";
        if (userAnswers[currentIdx] === index) {
            btn.classList.add('selected');
        }

        btn.onclick = function () {
            userAnswers[currentIdx] = index;
            loadQuestion();
        };
        container.appendChild(btn);
    });

    // Navigation buttons control
    document.getElementById('prev-btn').style.visibility = (currentIdx == 0) ? "hidden" : "visible";

    if (currentIdx == questions.length - 1) {
        document.getElementById('next-btn').style.display = "none";
        document.getElementById('submit-btn').style.display = "block";
    } else {
        document.getElementById('next-btn').style.display = "block";
        document.getElementById('submit-btn').style.display = "none";
    }
}

// BUTTON ACTIONS
function goNext() {
    if (userAnswers[currentIdx] === null) {
        Swal.fire("Note", "Pehle ek option select karein", "info");
    } else {
        currentIdx++;
        loadQuestion();
    }
}

function goPrev() {
    if (currentIdx > 0) {
        currentIdx--;
        loadQuestion();
    }
}

// RESET QUIZ LOGIC (Bina logout kiye dobara shuru karna)
function restartQuiz() {
    currentIdx = 0;
    userAnswers = new Array(questions.length).fill(null);
    loadQuestion();
}

// LOGOUT LOGIC (Sirf button click par)
function handleLogout() {
    Swal.fire({
        title: 'Logout?',
        text: 'Kya aap portal se bahar nikalna chahte hain?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, Logout'
    }).then(function (res) {
        if (res.isConfirmed) {
            localStorage.clear();
            window.location.href = "index.html";
        }
    });
}

// SUBMIT & RESULT LOGIC
function confirmSubmit() {
    var score = 0;
    userAnswers.forEach(function (ans, i) {
        if (ans == questions[i].correct) score++;
    });

    Swal.fire({
        title: 'Quiz Result',
        html: `Aapka score: <b>${score} / ${questions.length}</b>`,
        icon: 'success',
        showCancelButton: true,
        confirmButtonText: 'Restart Quiz',
        cancelButtonText: 'Close'
    }).then(function (result) {
        if (result.isConfirmed) {
            restartQuiz();
        }

    });
}