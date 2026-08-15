// ============================================
// DIKSHIKA WEBSITE — COMPLETE SCRIPT
// ============================================


// ---------- SCREENS ----------

const home = document.getElementById("home");
const second = document.getElementById("second");
const third = document.getElementById("third");
const question = document.getElementById("question");
const reveal = document.getElementById("reveal");
const final = document.getElementById("final");


// ---------- BUTTONS ----------

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");
const nextBtn = document.getElementById("nextBtn");

const yesBtn = document.getElementById("yesBtn");
const maybeBtn = document.getElementById("maybeBtn");

const lastBtn = document.getElementById("lastBtn");


// ============================================
// SCREEN 1 → SCREEN 2
// ============================================

startBtn.addEventListener("click", () => {

    home.classList.add("hide");

    setTimeout(() => {
        second.classList.add("show");
    }, 500);

});


// ============================================
// SCREEN 2 → SCREEN 3
// ============================================

continueBtn.addEventListener("click", () => {

    second.classList.remove("show");

    setTimeout(() => {
        third.classList.add("show");
    }, 500);

});


// ============================================
// INTERACTIVE CARDS
// ============================================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("click", () => {

        if (card.classList.contains("revealed")) {
            return;
        }

        const message = card.dataset.message;

        const paragraph = card.querySelector("p");

        paragraph.textContent = message;

        card.classList.add("revealed");

    });

});


// ============================================
// SCREEN 3 → QUESTION
// ============================================

nextBtn.addEventListener("click", () => {

    third.classList.remove("show");

    setTimeout(() => {
        question.classList.add("show");
    }, 500);

});


// ============================================
// MAYBE BUTTON
// ============================================

maybeBtn.addEventListener("click", () => {

    maybeBtn.style.transform = "translateX(10px)";

    setTimeout(() => {
        maybeBtn.style.transform = "translateX(-10px)";
    }, 100);

    setTimeout(() => {
        maybeBtn.style.transform = "translateX(0)";
    }, 200);

});


// ============================================
// YES → REVEAL SCREEN
// ============================================

yesBtn.addEventListener("click", () => {

    question.classList.remove("show");

    setTimeout(() => {

        reveal.classList.add("show");

        startTyping();

    }, 500);

});


// ============================================
// TYPEWRITER EFFECT
// ============================================

function startTyping() {

    const text = "I really like talking to you.";

    const typingText = document.getElementById("typingText");

    typingText.textContent = "";

    let index = 0;

    const typing = setInterval(() => {

        typingText.textContent += text[index];

        index++;

        if (index >= text.length) {
            clearInterval(typing);
        }

    }, 65);

}


// ============================================
// FINAL BUTTON
// ============================================

lastBtn.addEventListener("click", () => {

    reveal.classList.remove("show");

    setTimeout(() => {

        final.classList.add("show");

    }, 600);

});