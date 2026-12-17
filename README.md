# ⚽ Torneo Relámpago del Barrio

[ Descripción del proyecto ]

Programa de consola desarrollado con JavaScript y Node.js para gestionar los resultados de un torneo relámpago de microfútbol con cuatro equipos.

El programa valida los partidos registrados, descarta los resultados incorrectos, actualiza las estadísticas de los equipos, genera la tabla de posiciones y muestra el resumen final del torneo.

[ Tecnologías utilizadas ]

- JavaScript
- Node.js
- Git y GitHub

[ Integrantes del equipo ]

| Integrante | Célula | Clan | Responsabilidad |
|---|---|---|---|
| Ayder Arrieta | Odin | Ubuntu | Resultados y validaciones |
| Santiago Moreno | Odin | Ubuntu | Equipos y estadísticas |
| Valentina Ramiraz | Odin | Ubuntu | Reportes y clasificación |
| Brian Gil | Odin | Ubuntu | Integración, documentación y pruebas generales |

[ Funcionalidades ]

- Validación de partidos: equipos iguales, goles decimales y goles negativos.
- Identificación de partidos ganados por el equipo local, ganados por el visitante o empatados.
- Actualización de partidos jugados, victorias, empates, derrotas, goles y puntos.
- Ordenamiento de la tabla de posiciones.
- Identificación de equipos invictos.
- Cálculo del total de goles y del promedio por partido.
- Identificación del goleador del torneo.
- Presentación del campeón y de los goleadores del equipo campeón.

[ Estructura del proyecto ]
Orden de carpetas

torneo-relampago/
├── README.md
├── datos.js
├── main.js
├── src/
│   ├── resultados.js
│   ├── equipos.js
│   └── reportes.js
└── pruebas/
    ├── pruebaA.js
    ├── pruebaB.js
    └── pruebaC.js
```

[ Ejecución del proyecto ]

Es necesario tener Node.js instalado. Se puede verificar con:

```bash
node -v
```

Desde la raíz del proyecto, ejecuta:

```bash
node main.js
```

También puedes ejecutar las pruebas de cada módulo:

```bash
node pruebas/pruebaA.js
node pruebas/pruebaB.js
node pruebas/pruebaC.js
```

Las pruebas deben mostrar exactamente las respuestas esperadas antes de integrar el programa completo.

[ Ejemplo de salida ]

Salida obtenida al ejecutar `node main.js` desde la raíz del proyecto:

TORNEO RELÁMPAGO DEL BARRIO 

--- Partidos ---
Los Halcones 3 - 1 Rayo Azul → ganó Los Halcones
Deportivo Barrio 2 - 2 Furia Roja → empate
Rayo Azul 0 - 0 Furia Roja → empate
Los Halcones 1 - 1 Deportivo Barrio → empate
Partido descartado: Los goles no pueden ser negativos
Deportivo Barrio 4 - 2 Rayo Azul → ganó Deportivo Barrio
Partido descartado: Un equipo no puede jugar contra sí mismo (Rayo Azul)
Furia Roja 1 - 3 Los Halcones → ganó Los Halcones
Partido descartado: Los goles deben ser números enteros

Partidos válidos: 6 | Descartados: 3

--- Tabla de posiciones ---
1. Los Halcones | PJ 3 | G 2 | E 1 | P 0 | DG +4 | PTS 7
2. Deportivo Barrio | PJ 3 | G 1 | E 2 | P 0 | DG +2 | PTS 5
3. Furia Roja | PJ 3 | G 0 | E 2 | P 1 | DG -2 | PTS 2
4. Rayo Azul | PJ 3 | G 0 | E 1 | P 2 | DG -4 | PTS 1

--- Goles a favor ---
Los Halcones: ●●●●●●● 7
Deportivo Barrio: ●●●●●●● 7
Furia Roja: ●●● 3
Rayo Azul: ●●● 3

--- Resumen ---
Campeón: Los Halcones
Invictos: Los Halcones, Deportivo Barrio
Total de goles: 20
Promedio de goles por partido: 3.33
Goleador: Kevin Mosquera (Deportivo Barrio) con 4 goles
Goleadores del campeón: Sara Restrepo
```

[ Estado actual del proyecto ]

La estructura y los cuatro roles del proyecto están implementados. Los módulos de resultados, equipos y reportes están integrados en `main.js`, y las pruebas individuales junto con el programa completo han sido verificadas.

[ Responsabilidad del equipo ]

| Coder | Archivos | Responsabilidad |
|---|---|---|
| Ayder | `src/resultados.js` y `pruebas/pruebaA.js` | Validación y descripción de partidos |
| Santiago | `src/equipos.js` y `pruebas/pruebaB.js` | Creación y actualización de estadísticas |
| Valentina | `src/reportes.js` y `pruebas/pruebaC.js` | Tabla ordenada y reportes generales |
| Brian | `main.js` y `README.md` | Integración, documentación y pruebas finales |

