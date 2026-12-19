// DULCE ENCANTO - PRW 200
// Funcionalidades con JavaScript

// 1. Menú responsivo
const menuToggle = document.getElementById("menu-toggle");
const navegacion = document.getElementById("navegacion");

menuToggle.addEventListener("click", () => {
  navegacion.classList.toggle("activo");

  const abierto = navegacion.classList.contains("activo");
  menuToggle.textContent = abierto ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", abierto);
  menuToggle.setAttribute(
    "aria-label",
    abierto ? "Cerrar menú" : "Abrir menú"
  );
});

// 2. Cerrar el menú al seleccionar una sección
document.querySelectorAll(".navegacion a").forEach(enlace => {
  enlace.addEventListener("click", () => {
    navegacion.classList.remove("activo");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  });
});

// 3. Seleccionar un producto desde su tarjeta
const selectorProducto = document.getElementById("producto");

document.querySelectorAll(".boton-pedido").forEach(boton => {
  boton.addEventListener("click", () => {
    selectorProducto.value = boton.dataset.producto;
    document.getElementById("pedidos").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 4. Validar el formulario de pedidos
const formulario = document.getElementById("formulario-pedido");
const mensajeFormulario = document.getElementById("mensaje-formulario");

formulario.addEventListener("submit", evento => {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const producto = selectorProducto.value;
  const mensaje = document.getElementById("mensaje").value.trim();

  if (nombre.length < 3) {
    mostrarMensaje("Por favor, introduce un nombre válido.", "error");
    return;
  }

  if (!/^[0-9+\\s()-]{7,20}$/.test(telefono)) {
    mostrarMensaje("Por favor, introduce un teléfono válido.", "error");
    return;
  }

  if (!producto) {
    mostrarMensaje("Debes seleccionar un producto.", "error");
    return;
  }

  console.log("SOLICITUD DE PEDIDO");
  console.log("Nombre:", nombre);
  console.log("Teléfono:", telefono);
  console.log("Producto:", producto);
  console.log("Detalles:", mensaje);

  mostrarMensaje(
    `¡Gracias, ${nombre}! Tu solicitud de ${producto} fue registrada en esta demostración.`,
    "exito"
  );

  formulario.reset();
});

// 5. Mostrar mensajes de validación y confirmación
function mostrarMensaje(texto, tipo) {
  mensajeFormulario.textContent = texto;
  mensajeFormulario.style.color =
    tipo === "error" ? "#C0392B" : "#27834A";
}

console.log("Dulce Encanto se ha cargado correctamente.");
