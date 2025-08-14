const choices = ['rock', 'paper', 'scissor'];
let userCH = '';
let compCH = '';
const userANS = document.getElementById('answer');
const compANS = document.getElementById('compans');
const finalANS = document.getElementById('result');

function compMOVE() {
    compCH = choices[Math.floor(Math.random() * choices.length)];
    compANS.textContent = `Computer choose ${compCH}`;
    console.log(`Macbook Selected ${compCH}`);
}

function setResult(result) {
    finalANS.textContent = result;
}

function judge() {
    if (userCH === compCH) return setResult('DRAW');
    const winConditions = {
        rock: 'scissor',
        paper: 'rock',
        scissor: 'paper'
    };
    setResult(winConditions[userCH] === compCH ? 'VICTORY' : 'DEFEAT');
}

document.querySelectorAll('.choice button').forEach(button => {
    button.addEventListener('click', () => {
        userCH = button.className;
        console.log(`You Selected ${userCH}`);
        userANS.textContent = `You choose ${userCH}`;
        finalANS.style.display = 'block';
        compMOVE();
        judge();
    });
});
