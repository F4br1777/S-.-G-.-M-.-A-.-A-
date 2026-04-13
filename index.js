// script.js 
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que la pagina se actualice al enviar el formulario
    
    // Obtiene los valores de usuario y contraseña 
    const user = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const mensaje = document.getElementById('mensajeError');
    
    // Emulación de base de datos
    const usuarios = [
        {nombre: "admin", clave: "1234", rol: "administrador"},
        {nombre: "usuario", clave: "abcd", rol: "comun"}
    ];
    
    // Validación
    const usuarioEncontrado = usuarios.find(u => u.nombre === user && u.clave === password);
    
    if (usuarioEncontrado) {
        // Se guarda el rol en el navegador
        localStorage.setItem('userRole', usuarioEncontrado.rol);
        
        // Redirección basada en el rol del  usuario
        if (usuarioEncontrado.rol === 'administrador') {
            
            window.location.href = 'admin.html'; 
        } else {
            window.location.href = 'inicio-usuario.html';
        }
    } else {
        mensaje.textContent = 'Usuario o contraseña incorrectos';
    }
});