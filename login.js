
import { supabase } from "./supabase.js";

const message = document.getElementById("message");

function showMessage(text) {
    message.textContent = text;
}

// Spieler anmelden
window.login = async function () {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    showMessage("Anmeldung läuft...");

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        showMessage("Fehler: " + error.message);
        return;
    }

    await createPlayerData(data.user.id);

    showMessage("Erfolgreich angemeldet!");

    window.location.href = "home.html";
};

// Neues Konto erstellen
window.register = async function () {
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    if (password.length < 6) {
        showMessage("Dein Passwort muss mindestens 6 Zeichen haben.");
        return;
    }

    showMessage("Konto wird erstellt...");

    const { data, error } = await supabase.auth.signUp({
        email,
        password
    });

    if (error) {
        showMessage("Fehler: " + error.message);
        return;
    }

    if (data.session) {
        await createPlayerData(data.user.id);
        showMessage("Konto erstellt! Du wirst weitergeleitet...");
        window.location.href = "home.html";
    } else {
        showMessage("Fast fertig! Bitte bestätige deine E-Mail-Adresse.");
    }
};

// Spieldaten für neuen Spieler anlegen
async function createPlayerData(userId) {
    const { error } = await supabase
        .from("pet_data")
        .upsert(
            { user_id: userId },
            {
                onConflict: "user_id",
                ignoreDuplicates: true
            }
        );

    if (error) {
        showMessage("Fehler beim Speichern: " + error.message);
        throw error;
    }
}
