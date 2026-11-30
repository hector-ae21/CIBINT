# Operación Atalaya · Enunciado

[Volver al Tema 7](../../README.md)

Caso ficticio para trabajar el análisis de hipótesis, los sesgos, la expresión de probabilidad y confianza y la redacción del informe. **Mirto Ingeniería, Nexo Gestión Documental, Obras Lera, el nombre «Cobalto», las cuentas, los documentos y las fechas son datos de prueba.** No se incluyen documentos reales ni datos personales. Las direcciones IP pertenecen a rangos reservados para documentación y los dominios `.example` no se consultan.

## Situación

El 19 de noviembre de 2026 a las 09:30 UTC, un proveedor de inteligencia avisa a **Mirto Ingeniería** de que, según una publicación en un foro, un emisor que firma como «Cobalto» reivindica una intrusión en la empresa. La publicación incluye doce documentos del proyecto Ribera, una obra de infraestructura en dos fases, y afirma haber sustraído 40 GB. El proveedor no ha entregado los archivos: facilita sus títulos y capturas parciales de las portadas. El foro, que el proveedor identifica como `hxxp://cobalto-foro[.]example`, no se ha visitado.

Una hora después, un medio digital reproduce la reivindicación y menciona, sin citar fuente, a un antiguo empleado. En Mirto circulan ya varias explicaciones: un proveedor con acceso a la extranet, la persona que dejó la empresa en octubre tras una baja conflictiva, la brecha que sufrió en 2024 la constructora Obras Lera, socia de la primera fase, o una reivindicación sin fundamento.

El comité de dirección necesita una valoración antes del **20 de noviembre de 2026 a las 17:00 UTC** para decidir qué contener primero, a quién informar y qué decir si los medios preguntan.

## Requerimiento

| Elemento | Encargo |
|---|---|
| Destinatario | Comité de dirección de Mirto y responsable de seguridad |
| Decisión | Medidas de contención prioritarias y línea de comunicación con clientes y medios |
| Preguntas | ¿De dónde proceden los documentos publicados? ¿Qué vía de obtención está mejor apoyada? ¿Qué puede afirmarse sobre el volumen y el emisor? ¿Qué medidas se justifican ya y qué dato cambiaría la valoración? |
| Objeto | Publicación del 19 de noviembre y documentos del proyecto Ribera en la extranet de `mirto.example` |
| Corte | 20 de noviembre de 2026, 12:00 UTC |
| Producto | Matriz ACH, valoraciones y un informe breve con resumen ejecutivo y anexo técnico |
| Alcance | Análisis local del expediente y lectura de las referencias públicas indicadas |
| Exclusiones | Visitar el foro, descargar los archivos publicados, contactar con el emisor, investigar a la persona J-17 fuera del expediente, consultar las direcciones IP o probar credenciales |

## Materiales

| Archivo | Contenido |
|---|---|
| [fuentes.csv](datos/fuentes.csv) | Fichas ATA-F01 a ATA-F10, acceso, origen y limitaciones |
| [evidencias.csv](datos/evidencias.csv) | Evidencias ATA-E01 a ATA-E18 con tipo y dependencia |
| [hipotesis.csv](datos/hipotesis.csv) | Hipótesis de partida ATA-H1 a ATA-H5 |
| [documentos.csv](datos/documentos.csv) | Documentos ATA-D01 a ATA-D14 del proyecto Ribera |
| [descargas.csv](datos/descargas.csv) | Extracto del registro de la extranet |
| [cronologia.csv](datos/cronologia.csv) | Hitos ATA-C01 a ATA-C19 en UTC con su precisión |
| [Diccionario de datos](datos/README.md) | Campos, tipos de evidencia y límites de interpretación |
| [Registro de práctica](registro-practica.md) | Trabajo que se conserva entre ejercicios |

## Condiciones de uso

El análisis se limita al expediente. La persona J-17 aparece con un identificador y no debe buscarse ni enriquecerse con datos externos: el caso trata de valorar una hipótesis, no de investigar a nadie. Las afirmaciones de Nexo, del medio y del emisor se citan como suyas.

Las lecturas reales del tema explican métodos y casos públicos. No aportan evidencia sobre Mirto.

## Recorrido de prácticas

El orden de lectura lo marca el tema. Cada práctica se abre después de su explicación y devuelve al siguiente apartado principal.

| Orden | Práctica | Punto de apertura |
|---|---|---|
| 1 | [Hechos, inferencias y supuestos](01-hechos-inferencias-y-supuestos.md) | [Hechos, inferencias y supuestos](../../README.md#hechos-inferencias-y-supuestos) |
| 2 | [Cronología y matriz ACH](02-cronologia-y-matriz-ach.md) | [Técnicas de análisis estructurado](../../README.md#técnicas-de-análisis-estructurado) |
| 3 | [Sesgos y supuestos clave](03-sesgos-y-supuestos-clave.md) | [Sesgos cognitivos y contramedidas](../../README.md#sesgos-cognitivos-y-contramedidas) |
| 4 | [Probabilidad y confianza](04-probabilidad-y-confianza.md) | [Probabilidad y confianza](../../README.md#probabilidad-y-confianza) |
| 5 | [Informe y audiencias](05-informe-y-audiencias.md) | [Comunicación a públicos técnico y ejecutivo](../../README.md#comunicación-a-públicos-técnico-y-ejecutivo) |

Los CSV pueden abrirse con un editor o una hoja de cálculo, manteniendo los identificadores como texto.

[Volver al Tema 7](../../README.md) · [Definiciones](../../definiciones.md)
