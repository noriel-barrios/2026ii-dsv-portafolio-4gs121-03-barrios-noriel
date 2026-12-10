/* =====================================================================
   practica01.js — Programa principal de la Práctica 1 (Módulo IV)
   Datos de ConSentidos en JavaScript.
   Se carga después de salida.js y servicios.js (los tres con defer),
   así que aquí ya existen la función mostrar() y la constante SERVICIOS.

   Cómo trabajar este archivo:
   - Completa los TODO en orden, con la guía abierta: cada TODO tiene en
     la guía su explicación, un ejemplo o molde y una comprobación.
   - Respeta los nombres que ya vienen escritos (formatearPrecio, Cita…).
   - Reglas: const por defecto, === siempre, nada de var.
   ===================================================================== */
"use strict";

// =====================================================================
// PASO 1 · Revisar los datos
// =====================================================================
console.table(SERVICIOS);

mostrar("Servicios registrados", `La clínica ofrece ${SERVICIOS.length} servicios.`);


// =====================================================================
// PASO 2 · Función pura para el formato de precio
// =====================================================================
function formatearPrecio(valor) {
  if (valor === null) {
    return "no aplica";
  }
  return `B/. ${valor.toFixed(2)}`;
}


// =====================================================================
// PASO 3 · filter + map: servicios de una categoría
// =====================================================================
const CATEGORIA = "vacunas";

const deLaCategoria = SERVICIOS.filter((servicio) => servicio.categoria === CATEGORIA);

const lineas = deLaCategoria.map(({ nombre, precioPerro, precioGato, duracionMin }) =>
  `${nombre} · perro ${formatearPrecio(precioPerro)} · gato ${formatearPrecio(precioGato)} · ${duracionMin} min`
);

mostrar(`Servicios de la categoría «${CATEGORIA}»`, lineas);


// =====================================================================
// PASO 4 · reduce: costo de un plan de vacunación
// =====================================================================
const PLAN_CACHORRO = ["VAC-02", "VAC-02", "VAC-04", "VAC-01"];

const dosisDelPlan = PLAN_CACHORRO.map((codigo) =>
  SERVICIOS.find((servicio) => servicio.codigo === codigo)
);

const totalPlan = dosisDelPlan.reduce((total, servicio) => total + servicio.precioPerro, 0);

mostrar("Plan de vacunación de un cachorro", [
  ...dosisDelPlan.map((servicio, i) =>
    `Dosis ${i + 1}: ${servicio.nombre} · ${formatearPrecio(servicio.precioPerro)}`
  ),
  `Total del plan: ${formatearPrecio(totalPlan)}`,
]);
