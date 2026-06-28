export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    contador.textContent = carrito.length;
  }
};

export const mostrarMensaje = (texto) => {
  Swal.fire({
    title: "¡Atención!",
    text: `(texto)`,
    icon: "info",
    confirmButtonText: "Aceptar",
    confirmButtonColor: "#c6db23", 
    position: "center" 
  });
};