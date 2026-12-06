
let hunger = 80;
let happiness = 80;
let clean = 80;
let energy = 80;

const pet = localStorage.getItem("pet") || "Hund";
const emoji = localStorage.getItem("emoji") || "🐶";

let coins = Number(localStorage.getItem("coins")) || 100;

const petElement = document.getElementById("pet");

if (pet === "Hund") {
    petElement.innerHTML = `
        <img
            src="Fröhlicher Welpe mit rotem Halsband.png"
            alt="Mein Welpe"
            class="pet-image"
        >
    `;
} else {
    petElement.textContent = emoji;
}

document.getElementById("petName").textContent = pet;
document.getElementById("coins").textContent = coins;

function updateStats() {
    document.getElementById("hunger").value = hunger;
    document.getElementById("happiness").value = happiness;
    document.getElementById("clean").value = clean;
    document.getElementById("energy").value = energy;
}

function feedPet() {
    hunger = Math.min(100, hunger + 20);
    coins = Math.max(0, coins);
    updateStats();
}

function washPet() {
    clean = Math.min(100, clean + 25);
    updateStats();
}

function playPet() {
    if (energy >= 15) {
        happiness = Math.min(100, happiness + 20);
        energy = Math.max(0, energy - 15);
    }
    updateStats();
}

function sleepPet() {
    energy = Math.min(100, energy + 30);
    updateStats();
}

updateStats();
