const formular = document.getElementById('loginFormular');

formular.addEventListener('submit', (ereignis) => {
    ereignis.preventDefault();
    
    const emailEingabe = document.getElementById('loginEmail').value;
    const passwortEingabe = document.getElementById('loginPasswort').value;
    
    const gespeicherteEmail = localStorage.getItem('benutzerEmail');
    const gespeichertesPasswort = localStorage.getItem('benutzerPasswort');
    
    if (emailEingabe === gespeicherteEmail && passwortEingabe === gespeichertesPasswort) {
        window.location.href = 'eingabe.html';
    } else {
        document.getElementById('fehlerAnzeige').style.display = 'block';
    }
});