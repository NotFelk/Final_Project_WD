let names = [
  "World 1 of 3 \u00b7 The 400-Year Spaceship",
  "World 2 of 3 \u00b7 Mars, the day the sun went out",
  "World 3 of 3 \u00b7 The morning the sea was gone"
];

let worlds = [
  "You were born on a ship that left Earth 400 years ago. You've never seen the sky.",
  "You live in a town on Mars, and the sun went out eight minutes ago. The light hasn't told you yet.",
  "You wake up and the ocean is gone. Your mum's boat was 12 km out."
];

let skies = [
  "linear-gradient(#0b0e1c, #1d2a55)",
  "linear-gradient(#2a171b, #8a4632)",
  "linear-gradient(#24323a, #6e6047)"
];

let worldBox = document.querySelector("#world-box");
let worldName = document.querySelector("#world-name");
let worldText = document.querySelector("#world-text");
let worldButton = document.querySelector("#world-button");
let w = 0;

function showNextWorld() {
  w++;
  if (w > worlds.length - 1) {
    w = 0;
  }
  worldName.innerText = names[w];
  worldText.innerText = worlds[w];
  worldBox.style.backgroundImage = skies[w];
}

if (worldButton) {
  worldButton.addEventListener("click", showNextWorld);
}

let filterButtons = document.querySelectorAll(".filter-button");
let episodes = document.querySelectorAll(".episode");
let episodeCount = document.querySelector("#episode-count");

function filterEpisodes(status) {
  let shown = 0;

  for (let i = 0; i < episodes.length; i++) {
    if (status === "all" || episodes[i].classList.contains(status)) {
      episodes[i].style.display = "block";
      shown++;
    } else {
      episodes[i].style.display = "none";
    }
  }

  if (shown === 1) {
    episodeCount.innerText = "Showing 1 episode";
  } else {
    episodeCount.innerText = "Showing " + shown + " episodes";
  }
}

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function() {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
      filterButtons[j].setAttribute("aria-pressed", "false");
    }
    filterButtons[i].classList.add("active");
    filterButtons[i].setAttribute("aria-pressed", "true");

    filterEpisodes(filterButtons[i].getAttribute("data-status"));
  });
}

if (filterButtons.length > 0) {
  filterButtons[0].classList.add("active");
}
