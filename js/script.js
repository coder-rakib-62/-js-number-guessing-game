//---------- Input Dom
const player1Input = document.querySelector(".player1Input");
const playerTwoInput = document.querySelector(".playerTwoInput");

//---------- Div dom

const player1Div = document.querySelector(".player1Div");
const player2Div = document.querySelector(".player2Div");

//----------class Dom

const main = document.querySelector(".main");
const h2 = document.querySelector("h2");
const h3 = document.querySelector("h3");
const winner = document.querySelector(".winner");

//--------------Handler for player one

const handlePlayerOne = () => {
  if (player1Input.value == "") {
    main.style.border = "2px solid red";
  } else if (player1Input.value < 0 || player1Input.value > 10) {
    alert("Please choose an number between 0-10");
  } else {
    h2.innerHTML = "Player-2";
    player1Div.style = "display:none";
    player2Div.style = "display:block";
  }
};

//-------------Handler for player two

const handlePlayerTwo = () => {
  if (playerTwoInput.value == "") {
    alert("input cant be empty");
  } else if (playerTwoInput.value < 0 || playerTwoInput.value > 10) {
    alert("Please choose an number between 0-10");
  } else if (player1Input.value == playerTwoInput.value) {
    h3.innerHTML = "Player 2";
    winner.style = "display:block";
    main.style = "display:none";
    h2.style = "display:none";
  } else {
    h3.innerHTML = "Player 1";
    winner.style = "display:block";
    main.style = "display:none";
    h2.style = "display:none";
  }
};
