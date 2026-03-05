const meinFormular = document.getElementById('meinFormular');

meinFormular.onsubmit = function(ereignis) {
    ereignis.preventDefault();

    const neuerEintrag = {
        name: document.getElementById('feldName').value,
        email: document.getElementById('feldEmail').value,
        gäste: document.getElementById('feldGäste').value,
        datum: document.getElementById('feldDatum').value,
        kategorie: document.getElementById('feldKategorie').value,
        nachricht: document.getElementById('feldNachricht').value
    };

    const alteDaten = localStorage.getItem('eventAnmeldungen');
    let liste = [];

    if (alteDaten) {
        liste = JSON.parse(alteDaten);
    }

    liste.push(neuerEintrag);

    localStorage.setItem('eventAnmeldungen', JSON.stringify(liste));

    meinFormular.reset();
};