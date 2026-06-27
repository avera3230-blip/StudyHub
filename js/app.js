document.addEventListener("DOMContentLoaded", () => {

    // =============================
    // MODO OSCURO
    // =============================

    const botonModo = document.getElementById("modoOscuro");

    if (botonModo) {

        botonModo.addEventListener("click", () => {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {
                botonModo.innerHTML = "☀️ Modo Claro";
            } else {
                botonModo.innerHTML = "🌙 Modo Oscuro";
            }

        });

    }

    // =============================
    // VALIDACIÓN LOGIN
    // =============================

    const formulario = document.getElementById("loginForm");

    if (formulario) {

        formulario.addEventListener("submit", function (e) {

            e.preventDefault();

            const correo = document.getElementById("correo").value.trim();
            const clave = document.getElementById("clave").value.trim();

            const mensaje = document.getElementById("mensaje");

            if (correo === "" || clave === "") {

                mensaje.style.color = "red";
                mensaje.textContent = "Todos los campos son obligatorios.";

                return;

            }

            mensaje.style.color = "green";
            mensaje.textContent = "Inicio de sesión correcto.";

            // Espera 1.2 segundos y abre el Dashboard

            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1200);

        });

    }

});