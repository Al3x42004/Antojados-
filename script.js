//script.js
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    // Obtener los valores de los campos de entrada
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    // Aquí deberías implementar la lógica de autenticación, por ejemplo:
    if (email === 'admin@antojados.com' && password === 'password') {
        // Redirigir al usuario a la página de inicio
        window.location.href = 'index.html';
    } else {
        alert('Correo electrónico o contraseña incorrectos. Inténtalo de nuevo.');
    }
});
