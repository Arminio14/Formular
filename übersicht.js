const listenAnzeige = document.getElementById('liste');
const allesLöschenKnopf = document.getElementById('knopfAllesLöschen');

function ladeDaten() {
    const gespeicherteDaten = localStorage.getItem('eventAnmeldungen');
    let anmeldungen = [];

    if (gespeicherteDaten) {
        anmeldungen = JSON.parse(gespeicherteDaten);
    }

    listenAnzeige.innerHTML = "";

    if (anmeldungen.length === 0) {
        listenAnzeige.innerHTML = "<p>Es sind noch keine Anmeldungen vorhanden.</p>";
    } else {
        for (let i = 0; i < anmeldungen.length; i++) {
            const person = anmeldungen[i];

            const karte = document.createElement('div');
            karte.className = "eintrags-karte";

            karte.innerHTML = "<h3>" + person.name + "</h3>" +
                "<p>E-Mail: " + person.email + "</p>" +
                "<p>Gäste: " + person.gäste + "</p>" +
                "<p>Datum: " + person.datum + "</p>" +
                "<p>Kategorie: " + person.kategorie + "</p>" +
                "<p>Wunsch: " + person.nachricht + "</p>" +
                "<button class='lösch-button' onclick='löscheEinzeln(" + i + ")'>Diesen Eintrag löschen</button>";

            listenAnzeige.appendChild(karte);
        }
    }
}

window.löscheEinzeln = function(index) {
    const gespeicherteDaten = localStorage.getItem('eventAnmeldungen');
    let anmeldungen = JSON.parse(gespeicherteDaten);

    anmeldungen.splice(index, 1);

    localStorage.setItem('eventAnmeldungen', JSON.stringify(anmeldungen));
    ladeDaten();
};

allesLöschenKnopf.onclick = function() {
    const antwort = confirm("Möchtest du wirklich alles löschen?");
    if (antwort === true) {
        localStorage.removeItem('eventAnmeldungen');
        ladeDaten();
    }
};

ladeDaten();