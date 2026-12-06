
import { supabase } from "./supabase.js";

let player;
let hunger = 80;
let happiness = 80;
let clean = 80;
let energy = 80;
let coins = 100;
let pet = "Hund";
let emoji = "🐶";

async function startGame() {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = "login.html";
        return;
    }

    player = user;

    const { data, error: loadError } = await supabase
        .from("pet_data")
        .select("*")
        .eq("user_id", player.id)
        .single();

    if (loadError || !data) {
        alert("Deine Spieldaten konnten nicht geladen werden.");
        return;
    }

    pet = data.pet || "Hund";
    emoji = data.emoji || "🐶";
    coins = data.coins ?? 100;
    hunger = data.hunger ?? 80;
    happiness = data.happiness ?? 80;
    clean = data.clean ?? 80;
    energy = data.energy ?? 80;

    showPet();
    updateStats();
    document.getElementById("coins").textContent = coins;
    document.getElementById("petName").textContent = pet;
}

function showPet() {
    const element = document.getElementById("pet");

    if (pet === "Hund") {
        element.innerHTML = `
            <img
                src="Fröhlicher Welpe mit rotem Halsband.png"
                alt="Mein Welpe"
                class="pet-image"
            >
        `;
    } else {
        element.textContent = emoji;
    }
}

function updateStats() {
    document.getElementById("hunger").value = hunger;
    document.getElementById("happiness").value = happiness;
    document.getElementById("clean").value = clean;
    document.getElementById("energy").value = energy;
}

async function saveGame() {
    if (!player) return;

    const { error } = await supabase
        .from("pet_data")
        .update({
            pet,
            emoji,
            coins,
            hunger,
            happiness,
            clean,
            energy,
            updated_at: new Date().toISOString()
        })
        .eq("user_id", player.id);

    if (error) {
        alert("Speichern fehlgeschlagen: " + error.message);
    }
}

window.feedPet = async function () {
    hunger = Math.min(100, hunger + 20);
    updateStats();
    await saveGame();
};

window.washPet = async function () {
    clean = Math.min(100, clean + 25);
    updateStats();
    await saveGame();
};

window.playPet = async function () {
    if (energy >= 15) {
        happiness = Math.min(100, happiness + 20);
        energy = Math.max(0, energy - 15);
    }
    updateStats();
    await saveGame();
};

window.sleepPet = async function () {
    energy = Math.min(100, energy + 30);
    updateStats();
    await saveGame();
};

startGame();
