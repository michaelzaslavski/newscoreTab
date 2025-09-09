

let homeScore = document.getElementById("home-score");
let guestScore = document.getElementById("guest-score");
let homeTeamScore = 0
let guestTeamScore = 0

function homeScore1(){
    homeTeamScore += 1
    homeScore.textContent = homeTeamScore 
}

function homeScore2(){
    homeTeamScore += 2
    homeScore.textContent = homeTeamScore 
}

function homeScore3(){
    homeTeamScore += 3
    homeScore.textContent = homeTeamScore 
}

function guestScore1(){
    guestTeamScore += 1
    guestScore.textContent = guestTeamScore 
}

function guestScore2(){
    guestTeamScore += 2
    guestScore.textContent = guestTeamScore 
}

function guestScore3(){
    guestTeamScore += 3
    guestScore.textContent = guestTeamScore 
}

function saveScore() {
    homeTeamScore = 0
    guestTeamScore = 0
    homeScore.textContent = 0
    guestScore.textContent = 0
}