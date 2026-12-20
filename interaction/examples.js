let hooks = [
  "A quick whip-zoom into the first shot, so the very first frame is already moving.",
  "A question aimed at the viewer: \"Do you find yourself struggling to fall asleep?\"",
  "On-screen text that promises the payoff: \"Watch to the end to see the result.\""
];
let i = 0;

let $section = document.querySelector("#hook-types");

let $example = document.createElement("p");
$example.innerText = "Example hook: " + hooks[i];

let $button = document.createElement("button");
$button.type = "button";
$button.classList.add("tool-button");
$button.innerText = "Show another example";

function showNextExample() {
  i++;
  if (i > hooks.length - 1) {
    i = 0;
  }
  $example.innerText = "Example hook: " + hooks[i];
}

$button.addEventListener("click", showNextExample);

$section.appendChild($example);
$section.appendChild($button);
