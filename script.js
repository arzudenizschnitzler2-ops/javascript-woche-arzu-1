function showAlert() {
    alert("Hallo Welt!");
}

function changeText1() {
    document.getElementById("text").textContent = "1";
}

function changeText2() {
    document.getElementById("text").textContent = "2";
}

function changeImage1() {
    document.getElementById("bild").src =
    "https://plus.unsplash.com/premium_photo-1700838996339-de3bd9663344?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2hyaXN0bWFzfGVufDB8fDB8fHww";
}

function changeImage2() {
    document.getElementById("bild").src =
    "https://plus.unsplash.com/premium_photo-1669876530809-6cdc59954007?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
}
function addText() {
    const container = document.getElementById("container");
    const newP = document.createElement("p");
    newP.textContent = "Neues Element hinzugefügt";
    container.appendChild(newP);
}
function zeigeText() {
    const feld = document.getElementById("eingabe");
    const ausgabe = document.getElementById("ausgabe");
    ausgabe.textContent = feld.value;
}
function showInfo() {
    document.getElementById("info").textContent = "Syntax Institut - Lernen mit Struktur";
}
function favoriteColor(color) {
    document.getElementById("color").textContent = "Meine Lieblingsfarbe ist " + color;
}
function describeProduct(name, price) {
    document.getElementById("product").textContent =
        "Das Produkt " + name + " kostet " + price + " Euro.";
}
function addPoints() {
    const a = Number(document.getElementById("zahl1").value);
    const b = Number(document.getElementById("zahl2").value);

    const sum = a + b;

    document.getElementById("summe").textContent = sum;
}
function calculateFinalPrice(basePrice, discount, shipping) {
    return basePrice - discount + shipping;
}

function showFinalPrice() {
    const base = Number(document.getElementById('base').value);
    const discount = Number(document.getElementById('discount').value);
    const shipping = Number(document.getElementById('shipping').value);

    const result = calculateFinalPrice(base, discount, shipping);

    document.getElementById('final').textContent = result;
}
const btn = document.getElementById("myButton");
const out = document.getElementById("output");

btn.addEventListener("click", function() {
    out.textContent = "Button wurde geklickt!";
});
const colorBtn = document.getElementById("colorButton");
const box = document.getElementById("colorBox");

colorBtn.addEventListener("click", function() {
    if (box.style.background === "red") {
        box.style.background = "blue";
    } else {
        box.style.background = "red";
    }
});
let counter = 0;

document.getElementById("counterButton").addEventListener("click", function() {
    counter++;
    document.getElementById("counterDisplay").textContent = counter;
});
const num1 = document.getElementById("number1");
const num2 = document.getElementById("number2");
const result = document.getElementById("result");

document.getElementById("add").addEventListener("click", function() {
    result.textContent = "Ergebnis: " + (Number(num1.value) + Number(num2.value));
});

document.getElementById("sub").addEventListener("click", function() {
    result.textContent = "Ergebnis: " + (Number(num1.value) - Number(num2.value));
});

document.getElementById("mul").addEventListener("click", function() {
    result.textContent = "Ergebnis: " + (Number(num1.value) * Number(num2.value));
});

document.getElementById("div").addEventListener("click", function() {
    if(Number(num2.value) === 0) {
        result.textContent = "Fehler: Durch 0 darf man nicht teilen!";
    } else {
        result.textContent = "Ergebnis: " + (Number(num1.value) / Number(num2.value));
    }
});
const toggleBtn = document.getElementById("toggleButton");
const img = document.getElementById("image");

let sichtbar = true; // Zustand speichern

toggleBtn.addEventListener("click", function () {
    if (sichtbar) {
        img.style.display = "none";
        sichtbar = false;
    } else {
        img.style.display = "block";
        sichtbar = true;
    }
});
function changeColor() {
    document.getElementById("box").style.background = "blue";
}

toggleBtn.addEventListener("click", function () {
    if (sichtbar) {
        imgToggle.style.display = "none";
        sichtbar = false;
    } else {
        imgToggle.style.display = "block";
        sichtbar = true;
    }
});
const roundImg = document.getElementById("roundImage");
const roundBtn = document.getElementById("roundButton");
const resetBtn = document.getElementById("resetButton");

roundBtn.addEventListener("click", () => {
    roundImg.classList.add("rounded");
});

resetBtn.addEventListener("click", () => {
    roundImg.classList.remove("rounded");
});
const resizeImage = document.getElementById("resizeImage");
const smallerBtn = document.getElementById("smallerBtn");
const biggerBtn = document.getElementById("biggerBtn");

let currentSize = 200; 

smallerBtn.addEventListener("click", () => {
    currentSize -= 20;
    resizeImage.style.width = currentSize + "px";
});

biggerBtn.addEventListener("click", () => {
    currentSize += 20;
    resizeImage.style.width = currentSize + "px";
});
const bgBox = document.getElementById("bgBox");
const bgButton = document.getElementById("bgButton");

bgButton.addEventListener("click", function () {
    if (bgBox.style.background === "red") {
        bgBox.style.background = "blue";
    } else {
        bgBox.style.background = "red";
    }
});
// Aufgabe 5 – Eintrag mit Edit & Delete Buttons

const newEntryBtn = document.getElementById("newEntryBtn");
const entryContainer = document.getElementById("entryContainer");

newEntryBtn.addEventListener("click", function () {

    // 1. Neuer Container
    const entryBox = document.createElement("div");
    entryBox.style.marginBottom = "10px";

    // 2. Text
    const text = document.createElement("p");
    text.textContent = "Neuer Eintrag";
    text.style.display = "inline-block";
    text.style.marginRight = "10px";

    // 3. Input zum Bearbeiten
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.placeholder = "Text ändern";
    editInput.style.marginRight = "10px";

    // 4. Übernehmen-Button
    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Übernehmen";

    saveBtn.addEventListener("click", function () {
        if (editInput.value.trim() !== "") {
            text.textContent = editInput.value;
        }
    });

    // 5. Löschen-Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Löschen";

    deleteBtn.addEventListener("click", function () {
        entryBox.remove();
    });

    // Elemente in Box packen
    entryBox.appendChild(text);
    entryBox.appendChild(editInput);
    entryBox.appendChild(saveBtn);
    entryBox.appendChild(deleteBtn);

    // Box in Container einfügen
    entryContainer.appendChild(entryBox);
});
