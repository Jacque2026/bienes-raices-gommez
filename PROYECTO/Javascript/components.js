fetch("header.html")
    .then(respuesta => respuesta.text())
    .then(datos => {
document.getElementById("header").innerHTML = datos;
        activarVentanaNosotros();
        activarVentanaServicios();
        activarVentanaContacto();
        activarVentanaBuscado();
        activarMenuHamburguesa();
        activarFormularioContacto();
    });

fetch("footer.html")
    .then(respuesta => respuesta.text())
    .then(datos => {
document.getElementById("footer").innerHTML = datos;
    });
    function activarVentanaNosotros() {
    const boton = document.getElementById("abrir-nosotros");
    const ventana = document.getElementById("ventana-nosotros");
    const cerrar = document.getElementById("cerrar-nosotros");

    if (!boton || !ventana || !cerrar) return;

    if (boton.dataset.modalActivo === "true") return;
    boton.dataset.modalActivo = "true";

    boton.addEventListener("click", function(e) {
        e.preventDefault();
        ventana.hidden = false;
        cerrar.focus();
    });

    cerrar.addEventListener("click", function() {
        ventana.hidden = true;
        boton.focus();
    });

    ventana.addEventListener("click", function(e) {
        if (e.target === ventana) {
            ventana.hidden = true;
        }
    });

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && !ventana.hidden) {
            ventana.hidden = true;
            boton.focus();
        }
    });
}
function activarVentanaServicios() {
    const boton = document.getElementById("abrir-servicios");
    const ventana = document.getElementById("ventana-servicios");
    const cerrar = document.getElementById("cerrar-servicios");

    if (!boton || !ventana || !cerrar) return;

    boton.addEventListener("click", function(e) {
        e.preventDefault();
        ventana.hidden = false;
        cerrar.focus();
    });

    cerrar.addEventListener("click", function() {
        ventana.hidden = true;
        boton.focus();
    });

    ventana.addEventListener("click", function(e) {
        if (e.target === ventana) {
            ventana.hidden = true;
        }
    });

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && !ventana.hidden) {
            ventana.hidden = true;
            boton.focus();
        }
    });
}
function activarVentanaContacto() {
    const boton = document.getElementById("abrir-contacto");
    const ventana = document.getElementById("ventana-contacto");
    const cerrar = document.getElementById("cerrar-contacto");

    if (!boton || !ventana || !cerrar) return;

    boton.addEventListener("click", function(e) {
        e.preventDefault();
        ventana.hidden = false;
        cerrar.focus();
    });

    cerrar.addEventListener("click", function() {
        ventana.hidden = true;
        boton.focus();
    });

    ventana.addEventListener("click", function(e) {
        if (e.target === ventana) {
            ventana.hidden = true;
        }
    });

    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && !ventana.hidden) {
            ventana.hidden = true;
            boton.focus();
        }
    });
}
function activarVentanaBuscado() {
  const boton = document.getElementById("abrir-buscado");
  const ventana = document.getElementById("ventana-buscado");
  const cerrar = document.getElementById("cerrar-buscado");

  if (!boton || !ventana || !cerrar) return;

  boton.addEventListener("click", function(e) {
    e.preventDefault();
    ventana.hidden = false;
    cerrar.focus();
  });

  cerrar.addEventListener("click", function() {
    ventana.hidden = true;
    boton.focus();
  });

  ventana.addEventListener("click", function(e) {
    if (e.target === ventana) {
      ventana.hidden = true;
      boton.focus();
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && !ventana.hidden) {
      ventana.hidden = true;
      boton.focus();
    }
  });
}
// MENU HAMBURGUESA RESPONSIVE

/* MENÚ HAMBURGUESA */

function activarMenuHamburguesa() {
    const boton = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu-principal");

    if (!boton || !menu) return;

    boton.addEventListener("click", function () {
        const abierto = menu.classList.toggle("activo");

        boton.setAttribute("aria-expanded", abierto);
        boton.setAttribute("aria-label",
            abierto ? "Cerrar menú" : "Abrir menú");

        boton.innerHTML = abierto ? "&times;" : "&#9776;";
    });
}
/* CONEXIÓN CON GOOGLE SHEETS */

function activarFormularioContacto() {

    const formulario = document.getElementById("formulario-contacto");
    const estado = document.getElementById("estado-formulario");

    if (!formulario || !estado) return;

    const url = "https://script.google.com/macros/s/AKfycbxltmPqgjL_dPYZ3vwbblsURl0kctBfy6cf8l4sw6LJ30dVD92oQH5zLal-QHEKqAHz/exec";

    formulario.addEventListener("submit", async function(e) {

        e.preventDefault();

        const boton = formulario.querySelector('button[type="submit"]');

        boton.disabled = true;
        estado.textContent = "Enviando solicitud...";
        estado.style.color = "#557b65";

        try {

            await fetch(url, {
                method: "POST",
                mode: "no-cors",
                body: new FormData(formulario)
            });

            estado.textContent = "Solicitud enviada. Pendiente de confirmación.";

        } catch (error) {

            estado.textContent = "Error al enviar. Intenta nuevamente.";
            estado.style.color = "red";

        } finally {

            boton.disabled = false;

        }

    });

}