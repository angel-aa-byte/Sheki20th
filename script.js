// ---------- PASSWORD LOGIC ----------
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const passwordInput = document.getElementById("password-input");
const passwordButton = document.getElementById("password-button");
const passwordError = document.getElementById("password-error");

// Set your password here:
const CORRECT_PASSWORD = "physics20";

passwordButton.addEventListener("click", () => {
    const entered = passwordInput.value;
    if (entered === CORRECT_PASSWORD) {
        lockScreen.style.display = "none";
        mainContent.style.filter = "none";
    } else {
        passwordError.textContent = "Incorrect password. Try again.";
    }
});

// ---------- FRIENDS' MESSAGES ----------
const messagesList = document.getElementById("messages-list");
const friendNameInput = document.getElementById("friend-name");
const friendMessageInput = document.getElementById("friend-message");
const addMessageButton = document.getElementById("add-message-button");

addMessageButton.addEventListener("click", () => {
    const name = friendNameInput.value.trim();
    const messageText = friendMessageInput.value.trim();

    if (!name || !messageText) return;

    const messageDiv = document.createElement("div");
    messageDiv.className = "message";

    const title = document.createElement("h3");
    title.textContent = `From ${name}`;

    const text = document.createElement("p");
    text.textContent = messageText;

    messageDiv.appendChild(title);
    messageDiv.appendChild(text);
    messagesList.appendChild(messageDiv);

    friendNameInput.value = "";
    friendMessageInput.value = "";
});

// ---------- QUIZ GAME ----------
const quizOptions = document.querySelectorAll(".quiz-option");
const quizSubmit = document.getElementById("quiz-submit");
const quizResult = document.getElementById("quiz-result");

quizOptions.forEach(option => {
    option.addEventListener("click", () => {
        // Remove selected from siblings in same question
        const parent = option.parentElement;
        parent.querySelectorAll(".quiz-option").forEach(o => o.classList.remove("selected"));
        option.classList.add("selected");
    });
});

quizSubmit.addEventListener("click", () => {
    let score = 0;
    let total = 0;

    document.querySelectorAll(".quiz-question").forEach(question => {
        const selected = question.querySelector(".quiz-option.selected");
        const correctOption = question.querySelector(".quiz-option[data-correct='true']");
        if (correctOption) total++;
        if (selected && selected === correctOption) score++;
    });

    quizResult.textContent = `You scored ${score} out of ${total}.`;
});

// ---------- FLOWERS ----------
const flowersGrid = document.getElementById("flowers-grid");
const flowerMessage = document.getElementById("flower-message");
const flowerSymbolInput = document.getElementById("flower-symbol");
const flowerTextInput = document.getElementById("flower-text");
const addFlowerButton = document.getElementById("add-flower-button");

// Show message when clicking a flower
flowersGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (target.classList.contains("flower")) {
        const msg = target.getAttribute("data-message");
        flowerMessage.textContent = msg || "";
    }
});

// Add new flower
addFlowerButton.addEventListener("click", () => {
    const symbol = flowerSymbolInput.value.trim();
    const text = flowerTextInput.value.trim();

    if (!symbol || !text) return;

    const newFlower = document.createElement("div");
    newFlower.className = "flower";
    newFlower.textContent = symbol;
    newFlower.setAttribute("data-message", text);

    flowersGrid.appendChild(newFlower);

    flowerSymbolInput.value = "";
    flowerTextInput.value = "";
});

