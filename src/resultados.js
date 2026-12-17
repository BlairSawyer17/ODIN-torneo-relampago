// 1. Determinar el resultado del partido
function tipoResultado(golesLocal, golesVisitante) {
    if (golesLocal > golesVisitante) {
        return "local";
    } else if (golesLocal < golesVisitante) {
        return "visitante";
    } else {
        return "empate";
    }
}

// 2. Describir el resultado del partido
function describirPartido(partido) {
    const resultado = tipoResultado(
        partido.golesLocal,
        partido.golesVisitante
    );

    const marcador = `${partido.local} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.visitante}`;

    if (resultado === "local") {
        return `${marcador} → ganó ${partido.local}`;
    } else if (resultado === "visitante") {
        return `${marcador} → ganó ${partido.visitante}`;
    } else {
        return `${marcador} → empate`;
    }
}

// 3. Validar que el partido sea correcto
function validarPartido(partido) {
    if (partido.local === partido.visitante) {
        throw new Error(
            `Un equipo no puede jugar contra sí mismo (${partido.local})`
        );
    }

    if (!Number.isInteger(partido.golesLocal) ||
        !Number.isInteger(partido.golesVisitante)) {
        throw new Error("Los goles deben ser números enteros");
    }

    if (partido.golesLocal < 0 || partido.golesVisitante < 0) {
        throw new Error("Los goles no pueden ser negativos");
    }

    return true;
}

// 4. Crear una barra gráfica de goles
function barraDeGoles(goles) {
    let barra = "";

    for (let i = 0; i < goles; i++) {
        barra += "●";
    }

    return barra;
}

// Exportar las funciones
module.exports = {
    tipoResultado,
    describirPartido,
    validarPartido,
    barraDeGoles
};