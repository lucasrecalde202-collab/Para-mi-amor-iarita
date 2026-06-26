function iniciarSesion() {

    // Datos correctos
    const usuarioCorrecto = "Iara Nerea Devalle";
    const contraseñaCorrecta = "46029707";

    // Lo que escribió la persona
    const usuario = document.getElementById("usuario").value;
    const contraseña = document.getElementById("contraseña").value;

    // Comprobación
    if (usuario === usuarioCorrecto && contraseña === contraseñaCorrecta) {

        document.body.innerHTML = `
            <div class="mensaje">
                <h1>❤️ Hola mi amor ❤️</h1>

                <p>
                    Si estás leyendo esto...
                    <br><br>

                    Significa que encontraste la llave para entrar.
                    <br><br>

                    Quería hacerte esta pequeña sorpresa porque sos una persona muy importante para mí.
                    <br><br>

                    Gracias por estar conmigo,
                    por hacerme reír,
                    por acompañarme siempre.
                    <br><br>

                    Te amo muchísimo. ❤️
                </p>
            </div>
        `;

    } else {

        document.getElementById("mensajeError").innerText =
            "❌ Usuario o contraseña incorrectos.";

    }

}