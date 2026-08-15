let score =
      JSON.parse(localStorage.getItem('score'))
      || {
        wins: 0,
        losses: 0,
        ties: 0
      };


    updateScoreElement();

    let isAutoPlaying=false;
let intervalId;
function autoPlay(){
  if(!isAutoPlaying){
  intervalId= setInterval(()=>{
    const playerMove=pickComputerMove();
    playGame(playerMove);
  },1000
);
isAutoPlaying=true;
}else{
  clearInterval(intervalId);
  isAutoPlaying=false;
}
}

document.querySelector('.js-rock-button').addEventListener('click',()=>{
  playGame('rock');
});
document.querySelector('.js-paper-button').addEventListener('click',()=>{
  playGame('paper');
});
document.querySelector('.js-scissors-button').addEventListener('click',()=>{
  playGame('scissors');
});

document.body.addEventListener('keydown',(event)=>{
  if(event.key==='r'){
    playGame('rock');
  }else if(event.key==='p'){
    playGame('paper');
  }else if( event.key==='s'){
    playGame('scissors');
  }
});


    function playGame(playerMove) {
      const computerMove = pickComputerMove();
      let result = '';

      if (playerMove === 'scissors') {
        if (computerMove === 'rock') {
          result = 'You lose.'
        } else if (computerMove === 'paper') {
          result = 'You win.';
        }
        else if (computerMove === 'scissors') {
          result = 'Tie.';
        }

      } else if (playerMove === 'paper') {
        if (computerMove === 'rock') {
          result = 'You win.'
        } else if (computerMove === 'paper') {
          result = 'Tie.';
        }
        else if (computerMove === 'scissors') {
          result = 'You lose.';
        }

      } else if (playerMove === 'rock') {
        if (computerMove === 'rock') {
          result = 'Tie.'
        } else if (computerMove === 'paper') {
          result = 'You lose.';
        }
        else if (computerMove === 'scissors') {
          result = 'You win.';
        }
      }

      if (result === 'You win.') {
        score.wins++;
      } else if (result === 'You lose.') {
        score.losses++;
      } else if (result === 'Tie.') {
        score.ties++;
      }



      localStorage.setItem('score', JSON.stringify(score));

updateScoreElement();

document.querySelector('.js-result')
.innerHTML=result;

document.querySelector('.js-moves').innerHTML=

     `You
  <img class="move-icon" src="images/${playerMove}-emoji.png">
  <img class="move-icon" src="images/${computerMove}-emoji.png"
  >
  Computer`;
    }

    function updateScoreElement () {
      document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.wins},Losses: ${score.losses},Ties:${score.ties}`;

    }

    function pickComputerMove() {

      const randomNumber = Math.random()

      let computerMove = '';

      if (randomNumber >= 0 && randomNumber < 1 / 3) {
        if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          console.log('paper')
        } computerMove = 'rock';
      } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
        computerMove = 'paper';
      } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
        computerMove = 'scissors';
      }

      return computerMove;
    }

    console.log('hello'.length);
    console.log('hello'.toUpperCase());


    const object1 = {
      message: 'hello'
    };
    const object2 = object1;

    object1.message = 'good morning';
    console.log(object1);

    const object3 = {
      message: 'good morning'
    };
    console.log(object3 === object1);
    console.log(object2 === object1);

    const object4 = {
      message: 'good morning',
      price: 799
    };
    //const message=object4.message;
    const { message, price } = object4;
    console.log(message);
    console.log(price);

    const object5 = {
      message,
      //method: function function1() {
      //console.log('method');
      //}
      method() {
        console.log('method');
      }
    };
    console.log(object5);