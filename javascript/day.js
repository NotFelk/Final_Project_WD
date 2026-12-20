let today = new Date();
let day = today.getDay();


let message = "";
if (day === 0) {
  message = "It's Sunday! That means tomorrow is Monday. Womp womp.";
} else if (day === 1) {
  message = "Happy Monday! I wanna go home lol.";
} else if (day === 2) {
  message = "Tuesday! Only one class today.";
} else if (day === 3) {
  message = "Hump Day!";
} else if (day === 4) {
  message = "We're almost there!";
} else if (day === 5) {
  message = "We made it. Enjoy the weekend.";
} else {
  message = "What to do today. Play videogames? Work on homework? Work on my game?";
}

document.querySelector("#dayMessage").innerText = message;

let color = "#3fd0c9";
if (day === 1) {
  color = "#9b8cff";
}
if (day === 3) {
  color = "#9b8cff";
}

let badge = document.querySelector("#logo .badge");
let wave = document.querySelector("#logo .wave");
badge.style = "stroke: " + color;
wave.style = "stroke: " + color;
