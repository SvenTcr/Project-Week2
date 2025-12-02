const users = [
    { username: 'gebruiker1', password: '1234' },
    { username: 'gebruiker2', password: '4321' },
    { username: 'gebruiker3', password: '0000' }
];

function login() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const notification = document.getElementById('notification');
    
    const username = usernameInput.value;
    const password = passwordInput.value;

    if (!username || !password) {
        showNotification(notification, 'Vul alle velden in.', 'red');
        return;
    }

    const user = users.find(user => user.username === username && user.password === password);

    if (user) {
        showNotification(notification, 'Inloggen succesvol!', 'green');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showNotification(notification, 'Ongeldige gebruikersnaam of wachtwoord.', 'red');
    }
}

function showNotification(element, message, color) {
    element.style.color = color;
    element.textContent = message;
}