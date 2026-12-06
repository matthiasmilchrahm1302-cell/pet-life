
let hunger = 80;
let happiness = 80;
let clean = 80;
let energy = 80;

let pet = localStorage.getItem("pet") || "Hund";
let emoji = localStorage.getItem("petEmoji") || "🐶";

document.getElementById("pet").textContent = emoji;
document.getElementById("petName").textContent = pet;

function updateStats() {
    document.getElementById("hunger").value = hunger;
    document.getElementById("happiness").value = happiness;
    document.getElementById("clean").value = clean;
    document.getElementById("energy").value = energy;
}

function feedPet() {
    hunger = Math.min(100, hunger + 20);
    happiness = Math.min(100, happiness + 5);
    updateStats();
}

function washPet() {
    clean = Math.min(100, clean + 25);
    happiness = Math.min(100, happiness + 5);
    updateStats();
}

function playPet() {
    if (energy < 15) {
        alert("Dein Tier ist zu müde!");
        return;
    }

    happiness = Math.min(100, happiness + 20);
    energy = Math.max(0, energy - 15);
    hunger = Math.max(0, hunger - 5);
    updateStats();
}

function sleepPet() {
    energy = Math.min(100, energy + 30);
    updateStats();
}

updateStats();
