const chalk = require("chalk");
const fs = require("fs");
const path = require("path");

// JSON dosyasını oku
const jsonPath = path.join(__dirname, "films.json");
const filmData = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));
const films = filmData.films;

const loadingSteps = [
  "> Initializing Movie Selector 3000...",
  "> Scanning movie database...",
  "> Preparing popcorn...",
  "> Calibrating projector...",
  "> Reviewing film ratings...",
  "> Analyzing your mood...",
  "> Thinking very deeply...",
  "> Contacting the universe...",
  "> Finalizing results...",
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function animateProgressBar(text, duration = 4000) {
  process.stdout.write(text + " [");
  const steps = 20;
  for (let i = 0; i < steps; i++) {
    await sleep(duration / steps);
    process.stdout.write("█");
  }
  process.stdout.write("]\n");
}

function drawAsciiCinema() {
  console.clear();
  console.log(`
╔════════════════════════════════════╗
║           WELCOME TO THE           ║
║            ASCII CINEMA            ║
╚════════════════════════════════════╝
`);
}

async function runMovieSelector() {
  drawAsciiCinema();

  for (const step of loadingSteps) {
    await animateProgressBar(step, 1200);
  }

  await sleep(1000);
  const selectedFilm = films[Math.floor(Math.random() * films.length)];

  console.log("\n✨ Calculations complete!");
  console.log("🎉 The movie you'll be watching tonight is:");
  console.log("📺 " + chalk.green(selectedFilm));
  console.log("\n🎬 Enjoy your movie night!\n");
}

runMovieSelector();
