const xpCount = document.getElementById("xp-count");
document.getElementById("complete-task").addEventListener("click", function () {
    xpCount.textContent = parseInt(xpCount.textContent) + 10;
});

const modal = document.getElementById("modal");

document.getElementById("open-quest").addEventListener("click", function () {
    modal.classList.remove("hidden");
});

document.getElementById("close-quest").addEventListener("click", function () {
    modal.classList.add("hidden");
});

const inventory = document.getElementById("inventory");
const stats = document.getElementById("stats");

document.getElementById("inventory-tab").addEventListener("click", function () {
    stats.classList.add("hidden");
    inventory.classList.remove("hidden");
});

document.getElementById("stats-tab").addEventListener("click", function () {
    inventory.classList.add("hidden");
    stats.classList.remove("hidden");
});

const themeSelect = document.getElementById("theme");
const card = document.getElementById("character-card");
const characterName = document.getElementById("character-name");

themeSelect.addEventListener("change", function () {
    card.classList.remove("warrior", "mage", "rogue");
    switch (themeSelect.value) {
        case "Воин":
            characterName.textContent = "Громила";
            card.classList.add("warrior");
            break;
        case "Маг":
            characterName.textContent = "Магистр";
            card.classList.add("mage");
            break;
        case "Разбойник":
            characterName.textContent = "Тень";
            card.classList.add("rogue");
            break;
    }
});
