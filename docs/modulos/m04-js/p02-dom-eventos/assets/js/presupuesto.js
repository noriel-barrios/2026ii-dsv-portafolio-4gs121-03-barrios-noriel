/* =====================================================================
   presupuesto.js — Programa de la Práctica 2 (Módulo IV)
   Presupuesto interactivo con el DOM y eventos.
   Se carga después de servicios.js (ambos con defer): aquí ya existe
   el arreglo SERVICIOS y el árbol del DOM está completo.

   Cómo trabajar este archivo:
   - Completa los TODO en orden, con la guía abierta: cada TODO tiene
     en la guía su explicación, un ejemplo y una comprobación.
   - Las funciones ya están declaradas con su nombre y sus parámetros:
     solo escribe su cuerpo. No cambies los nombres.
   - No uses innerHTML.
   ===================================================================== */
"use strict";

// Función pura de la Práctica 1 (ya resuelta)
function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}

// =====================================================================
// PASO 1 · Referencias y tabla de servicios
// =====================================================================

const tablaServicios = document.querySelector("#tabla-servicios");
const sinResultados = document.querySelector("#sin-resultados");
const filtroCategoria = document.querySelector("#filtro-categoria");
const filtroEspecie = document.querySelector("#filtro-especie");
const buscar = document.querySelector("#buscar");
const listaPlan = document.querySelector("#lista-plan");
const planVacio = document.querySelector("#plan-vacio");
const totalPlan = document.querySelector("#total-plan");
const formSolicitud = document.querySelector("#form-solicitud");
const resumen = document.querySelector("#resumen");


const plan = []; // códigos de los servicios elegidos, sin repetir. Ej.: ["VAC-01", "CON-01"]

// 1.2 Función auxiliar YA RESUELTA: crea una celda <td> con su texto.
//   crearCelda("VAC-01")                → <td>VAC-01</td>
//   crearCelda("no aplica", "no-aplica") → <td class="no-aplica">no aplica</td>
function crearCelda(texto, clase) {
  const td = document.createElement("td");
  td.textContent = texto;
  if (clase) td.classList.add(clase);
  return td;
}

function crearFila(servicio) {
  const fila = document.createElement("tr");
  fila.dataset.codigo = servicio.codigo;

  fila.append(
    crearCelda(servicio.codigo),
    crearCelda(servicio.nombre),
    crearCelda(servicio.categoria),
    crearCelda(formatearPrecio(servicio.precioPerro), servicio.precioPerro === null ? "no-aplica" : ""),
    crearCelda(formatearPrecio(servicio.precioGato), servicio.precioGato === null ? "no-aplica" : ""),
  );

  const boton = document.createElement("button");
  boton.type = "button";
  boton.dataset.codigo = servicio.codigo;
  const celdaBoton = document.createElement("td");
  celdaBoton.append(boton);
  fila.append(celdaBoton);

  if (plan.includes(servicio.codigo)) {
    fila.classList.add("en-plan");
    boton.textContent = "En el plan";
    boton.disabled = true;
  } else {
    boton.textContent = "Agregar";
  }
  return fila;
}

function pintarTabla() {
  const categoria = filtroCategoria.value;
  const texto = buscar.value.trim().toLowerCase();

  const visibles = SERVICIOS.filter((s) =>
    (categoria === "todas" || s.categoria === categoria) &&
    s.nombre.toLowerCase().includes(texto));

  tablaServicios.replaceChildren(...visibles.map(crearFila));
  sinResultados.hidden = visibles.length > 0;
}

// =====================================================================
// PASO 2 · Filtros
// =====================================================================

function llenarCategorias() {
  const categorias = [...new Set(SERVICIOS.map((s) => s.categoria))];
  const opciones = categorias.map((categoria) => {
    const opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    return opcion;
  });
  filtroCategoria.append(...opciones);
}

filtroCategoria.addEventListener("change", pintarTabla);
buscar.addEventListener("input", pintarTabla);
filtroEspecie.addEventListener("change", pintarPlan);


// =====================================================================
// PASO 3 · Mi plan
// =====================================================================

// TODO 3.1 precioSegunEspecie(servicio): devuelve precioPerro o precioGato
//   según lo elegido en filtroEspecie.
function precioSegunEspecie(servicio) {

}

// TODO 3.2 pintarPlan(): lista del plan, aviso de plan vacío y total.
function pintarPlan() {

}

// TODO 3.3 UN solo manejador "click" en tablaServicios para todos los «Agregar».

// TODO 3.4 UN solo manejador "click" en listaPlan para todos los «Quitar».


// =====================================================================
// PASO 4 · Solicitud con validación
// =====================================================================

// TODO 4.1 Referencias a los cuatro campos y arreglo campos (ver la guía).


// TODO 4.2 mensajePara(campo): devuelve el texto del error según campo.validity,
//   o "" si el campo es válido.
function mensajePara(campo) {

}

// TODO 4.3 mostrarError(campo): escribe el mensaje en el <span id="error-..."> del campo
//   y pone o quita la clase "invalido".
function mostrarError(campo) {

}

// TODO 4.4 revisarFecha(): la clínica no atiende los domingos (setCustomValidity).
function revisarFecha() {

}

// TODO 4.5 Manejador "input" en formSolicitud: revisa el campo que cambió.

// TODO 4.6 Manejador "submit" en formSolicitud: valida, arma la solicitud y muestra el resumen.


// =====================================================================
// INICIO
// =====================================================================
// TODO Llama aquí, en este orden, a llenarCategorias(), pintarTabla() y pintarPlan().
//   (Ve descomentando cada línea cuando hayas escrito su función.)
llenarCategorias();
pintarTabla();
// pintarPlan();
