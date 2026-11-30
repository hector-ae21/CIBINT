# Telar · Herramientas por fase

**Cuándo hacerlo:** después de [Herramientas por fase del ciclo de inteligencia](../../README.md#herramientas-por-fase-del-ciclo-de-inteligencia).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Elegir una herramienta principal y otra de contraste para cada fase del encargo de Telar, y justificar qué datos enviaría cada una y a quién. Se resuelve con el expediente, la tabla del tema y el [catálogo](../../herramientas.md), sin instalar ni consultar nada.

## Ejemplo resuelto

| Fase | Pregunta del encargo | Herramienta principal | Contraste | Datos enviados y destinatario | Límite |
|---|---|---|---|---|---|
| Procesamiento | ¿Qué valores del informe son dominios? | jq sobre `informe-sectorial.json` | Lectura directa del JSON | Ninguno: se ejecuta en local | La expresión decide qué campos se conservan |

Fíjate en lo que se ha descartado: pegar el informe en un servicio web de conversión. Es `TLP:AMBER` y la tarea puede hacerse en local, así que no hay motivo para enviarlo fuera.

## Trabajo

Completa la tabla para el encargo de Telar:

| Fase | Pregunta del encargo | Herramienta principal | Contraste | Datos enviados y destinatario | Límite |
|---|---|---|---|---|---|
| Planificación y dirección | | | | | |
| Obtención | | | | | |
| Procesamiento | | | | | |
| Análisis | | | | | |
| Difusión | | | | | |
| Retroalimentación | | | | | |

Después, responde con referencias a las fichas TEL-F:

1. ¿Qué herramientas de los temas 4 a 6 quedan fuera del alcance de Telar aunque serían útiles en un caso real? Explica qué exclusión del requerimiento lo impide.
2. Una compañera propone subir `informe-sectorial.json` a un convertidor en línea de JSON a CSV. ¿Qué condición de TEL-F02 lo impide y qué alternativa local existe?
3. ¿Qué fase del ciclo no puede automatizarse en este caso y por qué?
4. Para la propuesta de bloquear todo el feed en el cortafuegos, ¿qué fase se estaría saltando?

## Resultado

Conserva la tabla en el [registro](registro-practica.md#herramientas-por-fase) con una frase por fila. Justifica cada elección por la pregunta que responde, no por lo conocida que sea la herramienta.

**Al terminar:** [continuar el Tema 8: Qué conviene automatizar](../../README.md#qué-conviene-automatizar).
