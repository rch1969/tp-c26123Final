import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  const carrito = obtenerCarrito();
  carrito.push(producto);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  Swal.fire({
    title: "¡Agregado!",
    text: `Agregaste ${producto.nombre} a su carrito.`,
    icon: "success",
    confirmButtonText: "Genial",
    confirmButtonColor: "#28a745", 
    timer: 3000, 
    position: "center" 
  });
};

export const eliminarProducto = (indice) => {
  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);
  guardarCarrito(carrito);
  actualizarContador(carrito);
  Swal.fire({
    title: "¡Eliminado!",
    text: `El producto ha sido quitado de su carrito.`,
    icon: "success",
    confirmButtonText: "Aceptar",
    confirmButtonColor: "#e91515", 
    timer: 3000, 
    position: "center" 
  });
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador([]);
  Swal.fire({
    title: "¡Eliminar todo!",
    text: `Su carrito ha sido vaciado`,
    icon: "success",
    confirmButtonText: "Aceptar",
    confirmButtonColor: "#e91515", 
    timer: 3000, 
    position: "center" 
  });
}; 