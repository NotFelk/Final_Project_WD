let me = document.querySelector("#me");

let roll = Math.random();

let spot = "";
if (roll < 0.2) {
  spot = "top: auto; left: auto; bottom: 0; right: 0";
} else if (roll < 0.4) {
  spot = "top: auto; right: auto; bottom: 0; left: 40%";
} else if (roll < 0.6) {
  spot = "bottom: auto; left: auto; top: 0; right: 0";
} else if (roll < 0.8) {
  spot = "bottom: auto; right: auto; top: 0; left: 40%";
} else {
  spot = "top: auto; left: auto; bottom: 5%; right: 15%";
}

me.style = spot;
