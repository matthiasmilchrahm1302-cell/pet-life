
let coins = Number(localStorage.getItem("coins") || 100);
let pet = localStorage.getItem("pet") || "Hund";
let emoji = localStorage.getItem("petEmoji") || "🐶";

let wardrobe = JSON.parse(
    localStorage.getItem("wardrobe") || "[]"
);

let equipped = localStorage.getItem("equipped") || "";

document.getElementById("pet").textContent = emoji;
document.getElementById("petName").textContent = pet;

function updateShop() {
    document.getElementById("coins").textContent = coins;
    document.getElementById("clothing").textContent = equipped;

    let container = document.getElementById("wardrobe");
    container.innerHTML = "";

    wardrobe.forEach(item => {
        let button = document.createElement("button");
        button.textContent = item + " Anziehen";

        button.onclick = () => {
            equipped = item;
            localStorage.setItem("equipped", equipped);
            updateShop();
        };

        container.appendChild(button);
    });
}

function buyItem(item, price) {
    if (wardrobe.includes(item)) {
        alert("Du hast diesen Artikel bereits!");
        return;
    }

    if (coins < price) {
        alert("Du hast nicht genug Coins!");
        return;
    }

    coins -= price;
    wardrobe.push(item);

    localStorage.setItem("coins", coins);
    localStorage.setItem("wardrobe", JSON.stringify(wardrobe));

    alert("Gekauft! Du kannst es jetzt anziehen.");

    updateShop();
}

updateShop();
