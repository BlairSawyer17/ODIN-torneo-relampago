const ordenarTabla = (tabla) => [...tabla].sort((a, b) => {
    if (a.pts === b.pts) {
        if (a.dg === b.dg) {
            if (a.gf === b.gf) {
                return a.nombre.localeCompare(b.nombre, "es");
            }
            return b.gf - a.gf;
        }
        return b.dg - a.dg;
    }
    return b.pts - a.pts;
})

const formatearFila = (equipo, posicion) => `${posicion}. ${equipo.nombre} | PJ ${equipo.pj} | G ${equipo.pg} | E ${equipo.pe} | P ${equipo.pp} | DG ${equipo.dg > 0 ? "+" + equipo.dg : equipo.dg} | PTS ${equipo.pts}`;

const formatearTabla = (tablaOrdenada) => tablaOrdenada.map((equipo, i) => formatearFila(equipo, i + 1));

const nombresInvictos = (tabla) => tabla.filter((equipo) => equipo.pp === 0).map((equipo) => equipo.nombre);

const totalGoles = (tabla) => tabla.reduce((acc, equipo) => acc + equipo.gf, 0);

function goleadorDelTorneo(goleadores) {
    const goleadoresOrdenados = [...goleadores].sort((a, b) => {
            if (a.goles === b.goles) {
                return a.nombre.localeCompare(b.nombre, "es");
            }
            return b.goles - a.goles;
        })

    return goleadoresOrdenados[0];
}


const goleadoresDeEquipo = (goleadores, equipo) => goleadores.filter((goleador) => goleador.equipo == equipo).map((goleador)=> goleador.nombre);

module.exports = { ordenarTabla, formatearFila, formatearTabla, nombresInvictos, totalGoles, goleadorDelTorneo, goleadoresDeEquipo };