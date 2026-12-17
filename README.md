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
| Ayder | Odin | Ubuntu | Resultados y validaciones |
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

```text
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

[ Estado actual del proyecto ]

La estructura y los cuatro roles del proyecto están implementados. Los módulos de resultados, equipos y reportes están integrados en `main.js`, y las pruebas individuales junto con el programa completo han sido verificadas.

[ Responsabilidad del equipo ]

| Coder | Archivos | Responsabilidad |
|---|---|---|
| Ayder | `src/resultados.js` y `pruebas/pruebaA.js` | Validación y descripción de partidos |
| Santiago | `src/equipos.js` y `pruebas/pruebaB.js` | Creación y actualización de estadísticas |
| Valentina | `src/reportes.js` y `pruebas/pruebaC.js` | Tabla ordenada y reportes generales |
| Brian | `main.js` y `README.md` | Integración, documentación y pruebas finales |

Antes de subir cambios, actualiza la rama y revisa el estado:

```bash
git pull
git status
```

Luego registra y comparte la integración:

```bash
git add README.md main.js
git commit -m "Finaliza integración y documentación del torneo"
git push
```