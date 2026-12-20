// textsize.js: a button in the header switches between normal and larger text.

let $body = document.querySelector("body");
let $header = document.querySelector(".site-header");
let large = false;

let $size_button = document.createElement("button");
$size_button.type = "button";
$size_button.classList.add("tool-button");
$size_button.setAttribute("aria-pressed", "false");
$size_button.innerText = "Larger text";

function changeTextSize() {
  if (large) {
    $body.style = "";
    $size_button.innerText = "Larger text";
    $size_button.setAttribute("aria-pressed", "false");
    large = false;
  } else {
    $body.style = "font-size: 1.4rem";
    $size_button.innerText = "Normal text";
    $size_button.setAttribute("aria-pressed", "true");
    large = true;
  }
}

$size_button.addEventListener("click", changeTextSize);

$header.appendChild($size_button);
