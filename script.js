
let selectedAnimal = null;
let selectedEmoji = null;

function selectAnimal(name, emoji, element) {
    selectedAnimal = name;
    selectedEmoji = emoji;

    document.querySelectorAll(".animal").forEach(card => {
        card.classList.remove("selected");
    });

    element.classList.add("selected");

    document.getElementById("selected").textContent =
        emoji + " Dein neuer Freund: " + name;
}

function confirmAnimal() {
    if (!selectedAnimal) {
        alert("Wähle zuerst ein Tier aus!");
        return;
    }

    if (localStorage.getItem("pet")) {
        alert("Du hast bereits ein Starter-Tier!");
        return;
    }

    localStorage.setItem("pet", selectedAnimal);
    localStorage.setItem("petEmoji", selectedEmoji);
    localStorage.setItem("coins", "100");

    window.location.href = "home.html";
}
