let countHomeScore = 0;
let countGuestScore = 0;

document.getElementById("home-score").textContent = countHomeScore;
document.getElementById("guest-score").textContent = countGuestScore;


const btnEl = document.querySelector("button")
const selectHomeScore = document.getElementById("home-score")
const selectGuestScore = document.getElementById("guest-score")
const homeScoreContainerEl = document.querySelector(".home-score-container")
const guestScoreContainerEl = document.querySelector(".guest-score-container")


function homeAddOne() {
    selectHomeScore.textContent = countHomeScore += 1;
}

function homeAddTwo() {

    selectHomeScore.textContent = countHomeScore += 2;
}

function homeAddThree() {
    selectHomeScore.textContent = countHomeScore += 3;
}

function guestAddOne() {
    selectGuestScore.textContent = countGuestScore += 1;
}

function guestAddTwo() {
    selectGuestScore.textContent = countGuestScore += 2;
}

function guestAddThree() {
    selectGuestScore.textContent = countGuestScore += 3;
}

btnEl.addEventListener("click", function () {
    countHomeScore = 0;
    countGuestScore = 0;
    selectHomeScore.textContent = 0;
    selectGuestScore.textContent = 0;
})


