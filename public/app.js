const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const card = document.getElementById("card");
const nextBtn = document.getElementById("nextBtn");
const themeToggle = document.getElementById("themeToggle");

let revealed = false;
let currentJoke = null;

async function fetchJoke() {
  setupEl.textContent = "Loading...";
  punchlineEl.textContent = "";
  punchlineEl.classList.add("hidden");
  setupEl.classList.remove("fade-in");
  punchlineEl.classList.remove("fade-in");

  const res = await fetch("/api/jokes/random");
  const joke = await res.json();
  currentJoke = joke;

  setupEl.textContent = joke.setup;
  setupEl.classList.add("fade-in");
  revealed = false;
}

function reveal() {
  if (!revealed && currentJoke) {
    punchlineEl.textContent = currentJoke.punchline;
    punchlineEl.classList.remove("hidden");
    punchlineEl.classList.add("fade-in");
    revealed = true;
  } else {
    fetchJoke();
  }
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

card.addEventListener("click", reveal);
nextBtn.addEventListener("click", fetchJoke);
themeToggle.addEventListener("click", toggleTheme);

document.addEventListener("keydown", (e) => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    reveal();
  } else if (e.key.toLowerCase() === "n") {
    fetchJoke();
  }
});

fetchJoke();
