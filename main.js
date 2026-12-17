const { nombresEquipos, partidos, goleadores } = require("./datos");
const { describirPartido, validarPartido, barraDeGoles } = require("./src/resultados");
const { crearTabla, registrarPartido } = require("./src/equipos");
const {
    ordenarTabla,
    formatearTabla,
    nombresInvictos,
    totalGoles,
    goleadorDelTorneo,
    goleadoresDeEquipo
} = require("./src/reportes");

console.log("=== TORNEO RELÁMPAGO DEL BARRIO ===");
console.log("");
console.log("--- Partidos ---");

const tabla = crearTabla(nombresEquipos);
let validos = 0;
let descartados = 0;

for (const partido of partidos) {
    try {
        validarPartido(partido);
        registrarPartido(tabla, partido);
        console.log(describirPartido(partido));
        validos++;
    } catch (error) {
        console.log(`Partido descartado: ${error.message}`);
        descartados++;
    }
}

console.log("");
console.log(`Partidos válidos: ${validos} | Descartados: ${descartados}`);
console.log("");
console.log("--- Tabla de posiciones ---");

const ordenada = ordenarTabla(tabla);

for (const fila of formatearTabla(ordenada)) {
    console.log(fila);
}

console.log("");
console.log("--- Goles a favor ---");

for (const equipo of ordenada) {
    console.log(`${equipo.nombre}: ${barraDeGoles(equipo.gf)} ${equipo.gf}`);
}

console.log("");
console.log("--- Resumen ---");

const campeon = ordenada[0];
const golesTotales = totalGoles(tabla);
const promedio = (golesTotales / validos).toFixed(2);
const mejorGoleador = goleadorDelTorneo(goleadores);

console.log(`Campeón: ${campeon.nombre}`);
console.log(`Invictos: ${nombresInvictos(tabla).join(", ")}`);
console.log(`Total de goles: ${golesTotales}`);
console.log(`Promedio de goles por partido: ${promedio}`);
console.log(`Goleador: ${mejorGoleador.nombre} (${mejorGoleador.equipo}) con ${mejorGoleador.goles} goles`);
console.log(`Goleadores del campeón: ${goleadoresDeEquipo(goleadores, campeon.nombre).join(", ")}`);