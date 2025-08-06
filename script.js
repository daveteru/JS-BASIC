let userCH='';
let compCH='';
let userANS = document.getElementById('answer')
let compANS = document.getElementById('compans')
let finalANS = document.getElementById('result')

function compMOVE(){
const choices=['rock', 'paper' , 'scissor'];
const randomint=Math.floor(Math.random()*3);
compCH=choices[randomint];
compANS.textContent="Computer choose "+ compCH;
 console.log('Macbook Selected ' + compCH);
}

function win(){
        finalANS.textContent= "VICTORY";
}

function lose(){
        finalANS.textContent= "DEFEAT";
}

function draw(){
        finalANS.textContent= "DRAW";
}

function judge(){
    if (userCH === compCH)
    {draw()}
    else if ( userCH === 'paper' && compCH === 'rock'){
        win();
    }
    else if ( userCH === 'paper' && compCH === 'scissor'){
        lose();        
    }
    else if ( userCH === 'rock' && compCH === 'scissor'){
        win();
    }
    else if ( userCH === 'rock' && compCH === 'paper'){
        lose();          
    } 
    else if ( userCH === 'scissor' && compCH === 'rock'){
        win();
    }
    else if ( userCH === 'scissor' && compCH === 'paper'){
        lose();           
    }      
}

document.querySelectorAll('.choice button').forEach(button => {
    button.addEventListener('click', () => {
        userCH = button.className;
        console.log('You Selected ' + userCH);
        userANS.textContent= "You choose " + userCH ;
        finalANS.style.display='block';
        compMOVE();
        judge();
    });
});

