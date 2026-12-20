// colormode.js: adds a color mode icon to the portfolio page.
// Clicking it switches the page between the dark and light palettes.

let $body = document.querySelector("body");

// Build the button with JavaScript so it only shows up if the script runs.
let $toggle = document.createElement("button");
$toggle.type = "button";
$toggle.classList.add("mode-toggle");

// The icon is a vector graphic (SVG): a circle that is half filled.
$toggle.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/>' +
  '<path d="M12 3 A9 9 0 0 1 12 21 Z" fill="currentColor"/>' +
  '</svg>';

// Keep the label and the pressed state in sync with the current mode.
function updateButton() {
  let light = $body.classList.contains("light");
  let other_mode;
  if (light) {
    $toggle.setAttribute("aria-pressed", "true");
    other_mode = "dark";
  } else {
    $toggle.setAttribute("aria-pressed", "false");
    other_mode = "light";
  }
  let label = "Switch to " + other_mode + " mode";
  $toggle.setAttribute("aria-label", label);
  $toggle.title = label;
}

// Add or remove the "light" class on the body. The CSS does the rest.
function toggleMode() {
  $body.classList.toggle("light");
  updateButton();
}

$toggle.onclick = toggleMode;
updateButton();
$body.insertBefore($toggle, $body.firstChild);
