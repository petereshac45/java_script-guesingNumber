'use strict';
let secretNumber = parseInt((Math.random() * 20) + 1);
let score = 20;
let HIghScore = 0
console.log(secretNumber, typeof secretNumber)
document.querySelector('.check').addEventListener('click', function check() {
    let highScore;
    let guess = document.querySelector('.guess').value
    if (!guess) {
        document.querySelector('.message').textContent = 'No Number ! '
    } else if (guess == secretNumber) {
        document.querySelector('.message').textContent = 'you are correct !'
        document.querySelector('.number').textContent = secretNumber

        document.querySelector('body').style.backgroundColor = '#60b347'
        document.querySelector('.number').style.backgroundColor = '#eee'
        document.querySelector('.number').style.color = '#60b347'
        document.querySelector('.number').style.width = '30rem'
        if (score > HIghScore) {
            HIghScore = score
            document.querySelector('.label-highscore').textContent = ` 🥇 Highscore: ${HIghScore} `
        }
    } else if (guess > secretNumber) {
        if (score > 0) {
            document.querySelector('.message').textContent = 'this is high'
                --score;
            document.querySelector('.score').textContent = score
        } else {
            document.querySelector('.message').textContent = 'you lose a game '
            document.querySelector('.score').textContent = 0
        }
    } else if (guess < secretNumber) {
        if (score > 0) {
            document.querySelector('.message').textContent = 'this is low'

            --score;
            document.querySelector('.score').textContent = score
        } else {
            document.querySelector('.message').textContent = 'you lose a game '
            document.querySelector('.score').textContent = 0

        }
    }

})
document.querySelector('.again').addEventListener('click', function() {
    score = 20;
    secretNumber = parseInt(Math.random() * 21);
    document.querySelector('.score').textContent = score;
    document.querySelector('.number').textContent = '?'
    document.querySelector('.guess').value = '';
    document.querySelector('.number').style.backgroundColor = '#eee'
    document.querySelector('.number').style.color = '#222222'
    document.querySelector('body').style.backgroundColor = '#222'
    console.log(secretNumber, typeof secretNumber)
    document.querySelector('.message').textContent = 'Start guessing...'
})