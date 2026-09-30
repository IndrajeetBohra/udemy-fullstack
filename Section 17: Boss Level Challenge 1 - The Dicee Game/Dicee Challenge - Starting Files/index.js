let randomNumber1 = Math.floor(Math.random() * 6) + 1;
// console.log(randomNumber1);
let randomImage1 = "images/dice" + randomNumber1 + ".png";

let randomNumber2 = Math.floor(Math.random() * 6) + 1;
// console.log(randomNumber2);
let randomImage2 = "images/dice" + randomNumber2 + ".png";

if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "🚩Player 1 wins!";
} else if (randomNumber1 < randomNumber2) {
  document.querySelector("h1").innerHTML = "Player 2 wins! 🚩";
} else {
  document.querySelector("h1").innerHTML = "Draw!";
}

document.querySelector(".img1").setAttribute("src", randomImage1);

document.querySelector(".img2").setAttribute("src", randomImage2);
