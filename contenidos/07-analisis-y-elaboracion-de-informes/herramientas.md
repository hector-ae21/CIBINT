# Herramientas · Análisis y elaboración de informes

[Volver al tema](README.md) · [Definiciones](definiciones.md) · [Referencias](recursos.md)

En este tema las herramientas no obtienen datos: ordenan el razonamiento y ayudan a escribirlo. Una hoja de cálculo bien organizada sostiene un ACH completo, y un editor de texto con control de versiones permite revisar un informe línea a línea. Las prácticas de Operación Atalaya se resuelven sin cuentas externas ni programas de pago.

## Selección según la tarea

| Tarea | Opción adecuada | Precaución que debe registrarse |
|---|---|---|
| Construir y revisar una matriz ACH | Hoja de cálculo o CSV | La matriz organiza el juicio; no lo calcula |
| Ordenar hechos en el tiempo | Hoja de cálculo con fechas UTC, PlantUML o diagrams.net | Unificar zona horaria y marcar la precisión de cada fecha |
| Representar hipótesis y relaciones | PlantUML o diagrams.net | Cada nodo o flecha debe corresponder a algo escrito en el análisis |
| Redactar el informe | Markdown con la plantilla de la asignatura | Mantener el índice navegable y las referencias con identificador |
| Revisar cambios y comentarios | Git y revisión de *pull requests* | No incluir en el historial datos que no deban publicarse |
| Controlar la extensión | Recuento de palabras local | Contar solo el cuerpo según las instrucciones de la actividad |
| Revisar ortografía y estilo | Corrector local o en línea | Un corrector en línea recibe el texto completo |
| Apoyo de IA generativa | Asistente autorizado por la actividad | No es fuente de hechos; su uso se registra |

## Hoja de cálculo: la matriz ACH

### Cómo se organiza

La matriz se monta con las **hipótesis en columnas** y las **evidencias en filas**. Cada celda recibe una marca: `C` (consistente), `I` (inconsistente) o `N` (neutra o no aplicable). Junto a cada evidencia se añaden tres columnas más: fuente, credibilidad (alta, media o baja) y si es diagnóstica.

| Columna | Contenido |
|---|---|
| `evidencia_id` | Identificador que remite al expediente o al registro |
| `descripcion` | Hecho o afirmación en una línea, atribuida si procede |
| `fuente_id` y `credibilidad` | De dónde procede y cuánto apoyo tiene |
| Una columna por hipótesis | `C`, `I` o `N` |
| `diagnostica` | Sí o no, según discrimine entre hipótesis |
| `nota` | Motivo de las marcas dudosas |

LibreOffice Calc, Excel o cualquier hoja equivalente sirven. Abrir un CSV con identificadores como texto evita que la hoja los convierta en fechas o números.

### Procedimiento

1. Escribe las hipótesis en columnas antes de cargar la evidencia.
2. Recorre la matriz **por filas**: para cada evidencia, valora todas las hipótesis a la vez. Recorrerla por columnas favorece justificar la hipótesis preferida.
3. Cuenta las `I` de cada hipótesis con una fórmula como `=CONTAR.SI(C2:C15;"I")`.
4. Ordena las hipótesis por inconsistencias y revisa una a una las `I` de las dos mejor situadas: ¿qué credibilidad tienen?, ¿dependen de un supuesto?
5. Oculta las filas no diagnósticas y comprueba que la conclusión no cambia: si cambia, la evidencia no diagnóstica estaba pesando sin motivo.
6. Copia la matriz y altera el supuesto clave para ver cómo se mueve el resultado (análisis de sensibilidad).

El recuento es una ayuda para leer la matriz, no un resultado. Una única `I` de credibilidad alta puede pesar más que tres de credibilidad baja, y así debe explicarse en el texto.

### Programas específicos

Existen programas diseñados para el ACH que añaden ponderaciones y vistas de comparación. Para los casos de la asignatura la hoja de cálculo es suficiente y tiene una ventaja: cualquier revisor puede abrirla y ver cada marca sin instalar nada. Si se utiliza un programa específico, se exporta la matriz a CSV para conservarla junto al informe.

## PlantUML y diagrams.net: cronologías y árboles de hipótesis

**PlantUML** es un lenguaje de texto para describir diagramas. Es el que utilizan los diagramas de esta asignatura: cada uno está en la carpeta [`diagramas/`](../../diagramas/) como archivo `.puml` y se muestra en los temas mediante el servidor de PlantUML. Como el diagrama es texto, se revisa y se versiona igual que el resto del informe.

Un árbol de hipótesis sencillo se escribe así:

```text
@startuml
title Árbol de hipótesis de ejemplo
rectangle "¿Cómo se publicaron los documentos?" as q
rectangle "Acceso reciente a los sistemas" as a
rectangle "Sin acceso reciente" as b
rectangle "Cuenta de un tercero" as a1
rectangle "Filtración antigua reutilizada" as b1
q -down-> a
q -down-> b
a -down-> a1
b -down-> b1
@enduml
```

Para verlo hay tres opciones:

| Opción | Cómo funciona | Cuándo usarla |
|---|---|---|
| Extensión de PlantUML para el editor, por ejemplo en VS Code | Muestra la vista previa mientras escribes | Mientras redactas |
| Servidor web de PlantUML | Recibe el texto del diagrama y devuelve una imagen | Solo con diagramas sin datos sensibles |
| Enlace al archivo publicado, como en los temas | `![Título](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=URL_DEL_ARCHIVO_PUML)` | Repositorios públicos con material que puede difundirse |

Fíjate en el detalle de privacidad: el servidor público recibe el contenido completo del diagrama. Un árbol de hipótesis con nombres de personas, cuentas o proveedores reales no se envía a ese servidor. En ese caso se genera la imagen en local, con la extensión del editor, y se guarda el `.puml` junto al informe.

Un diagrama resume; no sustituye a la tabla de cronología, que conserva fuente, hora y precisión. **diagrams.net** (antes draw.io) permite dibujar a mano diagramas más libres y exportarlos como imagen o SVG. Si lo utilizas, guarda también el archivo editable para poder corregirlo.

Las referencias de sintaxis están en [recursos](recursos.md#escritura-revisión-y-diagramas).

## Markdown y control de versiones: escribir y revisar el informe

### Por qué Markdown

La [plantilla del informe](../../plantillas/plantilla-informe-inteligencia.md) está en Markdown. El texto plano permite comparar versiones, enlazar apartados, incluir tablas y diagramas, y convertir el documento a otros formatos cuando se necesite. Los títulos generan anclas: al cambiar un título hay que comprobar los enlaces del índice que apuntan a él.

### Git para revisar el razonamiento

Con **Git** cada versión del informe queda registrada. Dos órdenes son especialmente útiles en este tema:

```powershell
# Qué ha cambiado desde la última versión confirmada
git diff -- informe.md

# Qué cambió entre el segundo avance y el borrador actual (las etiquetas son ejemplos)
git diff avance-2 borrador -- informe.md
```

Una revisión por pares en un *pull request* permite comentar líneas concretas: «esta frase presenta como hecho una afirmación del proveedor», «falta la confianza de esta valoración». Esos comentarios y sus respuestas documentan cómo mejoró el análisis.

Antes de confirmar un cambio se revisa qué se sube: el historial conserva todo, incluso lo que se borra después. Datos personales, indicadores sin neutralizar o material de canales privados no se incorporan nunca a un repositorio publicable.

## Recuento de palabras y corrección

La extensión de los informes se fija sobre el cuerpo del texto. En PowerShell puede obtenerse un recuento aproximado de un archivo con:

```powershell
Get-Content .\informe.md -Raw | Measure-Object -Word
```

El resultado incluye tablas, títulos y anexos; para ajustarse a un límite hay que aplicar las reglas de la actividad, que indican qué partes se excluyen.

Un corrector ortográfico y de estilo ayuda a detectar frases largas, repeticiones y erratas. Los correctores en línea, como LanguageTool, reciben el texto para analizarlo; con informes que contengan información no publicable se utiliza un corrector local o la revisión manual.

## IA generativa como apoyo

Un asistente de IA puede ayudar a revisar la claridad de un párrafo, proponer una estructura o señalar frases ambiguas. Tiene límites que afectan directamente al análisis:

| Uso | Valoración | Motivo |
|---|---|---|
| Pedir que señale frases que mezclan hecho e inferencia | Útil con revisión | La decisión final sobre cada frase es del analista |
| Pedir alternativas de redacción para el resumen ejecutivo | Útil con revisión | Puede cambiar matices de probabilidad o confianza sin advertirlo |
| Pedir hipótesis alternativas que no se hayan considerado | Útil como estímulo | Cada hipótesis propuesta debe contrastarse con la evidencia del expediente |
| Pedir hechos, fechas o atribuciones sobre un caso | No admitido como fuente | Puede generar datos plausibles pero falsos; los hechos se citan de fuentes verificables |
| Pegar evidencias, datos personales o material no publicable | Excluido | El texto sale del entorno controlado |
| Pedir que asigne la probabilidad o la confianza | Excluido | Es el juicio que el informe debe justificar |

Cada uso se declara según el régimen de la actividad. Una respuesta de IA no se cita como referencia de un hecho.

[Volver al tema](README.md) · [Situación y recorrido de Atalaya](casos/operacion-atalaya/README.md)
