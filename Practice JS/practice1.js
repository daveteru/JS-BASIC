const titlecard = document.querySelectorAll('.result')
let counter = 0;
function hello(){
  counter++;
  titlecard.forEach( card => {
    card.innerHTML=counter;}
  )
  }
