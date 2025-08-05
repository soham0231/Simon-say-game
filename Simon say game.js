let gameSeq=[];
let userSeq=[];
let btns=['red','orange','teal','blue']

let started=false;
let level=0;
let h2=document.querySelector('h2');

document.addEventListener('keypress',function(){
    if (started== false) {
        console.log('game is started')
        started=true;

        levelUp();
    }
});

////level up / random color/ gamebtnflash
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;


    let randomidx=Math.floor(Math.random()*3); 
    let randomColor=btns[randomidx];
    let randombtn=document.querySelector(`.${randomColor}`)
    gamebtnFlash(randombtn);

    gameSeq.push(randomColor);
    console.log(gameSeq);

    // console.log(randomidx);
    // console.log(randomColor);
    // console.log(randombtn);


}
function gamebtnFlash(btn){
     btn.classList.add('flash');
     setTimeout(function(){
        btn.classList.remove('flash');
     },600);
}
 
//user btn flash

function userbtnFlash(btn){
     btn.classList.add('flash2');
     setTimeout(function(){
        btn.classList.remove('flash2');
     },600);
}

///////

let allBtns=document.querySelectorAll('.btn');

for(btn of allBtns){

    btn.addEventListener('click',function(){
         console.log(this);
         let btn=this;
         userbtnFlash(btn);

         let userColor=btn.getAttribute('id');
         console.log(userColor);
         userSeq.push(userColor);

         checkAns(userSeq.length-1);


    })
}

///check ans match (user seq and gameseq match)
         
function checkAns(idx) {
// console.log(`current level:${level}`);


   if (userSeq[idx]=== gameSeq[idx]) {
      if (userSeq.length== gameSeq.length) {
        setTimeout(levelUp,1000);
        console.log('same value');
      }
    }
  else {
    h2.innerHTML=`Game over ! Your score was <b>${level}</b>  <br>Press any key to start `;

      let body=document.querySelector('body');
      body.style.backgroundColor='red';

      setTimeout(function(){
         body.style.backgroundColor='white';
      },300);

     reset();
   }  


}

function reset(){
  started=false;
  gameSeq=[];
  userSeq=[];
  level=0;
}
