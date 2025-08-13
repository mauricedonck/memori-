
let previousImg = null;
let previousKader = null;
let isBusy = false; // voorkomt klikken tijdens animatie
let clickCount = 0; // teller voor aantal klikken

// Stel hier het totaal aantal paren in:
const totalPairs = 8; // voorbeeld: 8 paren = 16 kaarten
let foundPairs = 0;

function updateClickCounter() {
    document.getElementById("clickCounter").textContent = clickCount;
}

function changeimage(divElement) {
    if (isBusy) return; // bij veranderen animatie telt de klik niet mee

    const img = divElement.querySelector("img");
    const kaderClass = Array.from(divElement.classList).find(cls => cls.startsWith("kader"));

    if (img && kaderClass) {
        // Teller verhogen en tonen
        clickCount++;
        updateClickCounter();

        // Toon de geselecteerde afbeelding
        img.src = "img/" + kaderClass + ".png";

        if (!previousImg) {
            // Eerste kaart van  paar
            previousImg = img;
            previousKader = kaderClass;
        } else if (previousImg !== img) {
            // Tweede kaart van paar
            comparekader(kaderClass, img);
        }
    }
}

function comparekader(currentKader, currentImg) {
    const currentFilename = "img/" + currentKader + ".png";
    const previousFilename = "img/" + previousKader + ".png";

    if (currentFilename === previousFilename) {
        // Gelijke kaarten
        currentImg.style.border = "3px solid green";
        previousImg.style.border = "3px solid green";
        console.log("? Afbeeldingen zijn gelijk");

        foundPairs++;
        checkWin();

        // Reset zodat nieuwe ronde kan beginnen
        previousImg = null;
        previousKader = null;
    } else {
        // Verschillende kaarten
        currentImg.style.border = "3px solid red";
        previousImg.style.border = "3px solid red";
        console.log("? Afbeeldingen zijn verschillend – terugzetten...");

        isBusy = true; // blokkeer klikken
        setTimeout(() => {
            currentImg.src = "F1_logo.png";
            previousImg.src = "F1_logo.png";
            currentImg.style.border = "none";
            previousImg.style.border = "none";

            // Reset seletcie
            previousImg = null;
            previousKader = null;
            isBusy = false;
        }, 1000);
    }
}

function checkWin() {
    if (foundPairs === totalPairs) {
        setTimeout(() => {
            alert(`? Je hebt gewonnen in ${clickCount} klikken!`);
        }, 300); // kleine vertraging zodat laatste kleur zichtbaar blijft
    }
}

