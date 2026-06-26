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
                    Tu primera pagina!!!
                    <br><br>
                    

                    Esto era lo que borre sucia
                    <br><br>

                    
                    <br><br>

                    Te amo muchooo. ❤️
                </p>
            </div>
        `;

    } else {

        document.getElementById("mensajeError").innerText =
            "❌ Usuario o contraseña incorrectos.";

    }

}