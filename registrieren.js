const formular = document.getElementById('registrierungsFormular');

formular.addEventListener('submit', (ereignis) => {
    ereignis.preventDefault();
    
    localStorage.setItem('benutzerEmail', document.getElementById('registrierungsEmail').value);
    localStorage.setItem('benutzerPasswort', document.getElementById('registrierungsPasswort').value);
    localStorage.setItem('benutzerGeburtsdatum', document.getElementById('registrierungsGeburtsdatum').value);
    localStorage.setItem('benutzerGeschlecht', document.getElementById('registrierungsGeschlecht').value);
    
    alert('Konto erfolgreich erstellt!');
    window.location.href = 'login.html';
});