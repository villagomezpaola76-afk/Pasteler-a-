document.addEventListener("DOMContentLoaded", () => {

    const nombre = document.getElementById("inputnombre");
    const enviar = document.getElementById("btnenviar");
    const inicioSesion = document.getElementById("inicioSesion");
    const contenido = document.getElementById("contenidoPagina");
    const resultado = document.getElementById("res");
    const musica = document.getElementById("musicaFondo");

    document.getElementById("nombreUsuario").textContent =
        localStorage.getItem("nombreguardado") || "";

    enviar.addEventListener("click", () => {

        const nombreIngresado = nombre.value.trim();

        if (nombreIngresado === "") {
            resultado.textContent = "Escribe tu nombre para continuar.";
            return;
        }

        localStorage.setItem("nombreguardado", nombreIngresado);

        inicioSesion.style.display = "none";
        contenido.style.display = "block";

        document.getElementById("nombreUsuario").textContent =
            nombreIngresado;

        // Reproducir música al entrar
        musica.volume = 0.4;

        musica.play().catch(error => {
            console.log("No se pudo reproducir el audio:", error);
        });

    });

});
