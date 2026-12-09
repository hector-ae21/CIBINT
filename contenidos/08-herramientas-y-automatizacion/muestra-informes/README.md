# Muestra de informes profesionales de inteligencia

[Volver al Tema 8](../README.md#medir-una-muestra-qué-apartados-usan-los-informes-profesionales) · [Volver al Tema 7](../../07-analisis-y-elaboracion-de-informes/README.md#qué-incluyen-los-informes-profesionales)

Esta carpeta contiene una **muestra codificada de 37 informes públicos de inteligencia de amenazas**, publicados entre el 13 de julio y el 8 de diciembre de 2026 por ocho productores, y el script que calcula con qué frecuencia aparece cada apartado. Se preparó para la asignatura el 9 de diciembre de 2026.

No existe, que sepamos, un estudio publicado que mida qué apartados incluyen los informes profesionales de inteligencia de amenazas. Las plantillas y guías del sector dicen qué **debería** tener un informe. Esta muestra mide qué **tienen** los informes publicados recientemente. Es pequeña y tiene límites, que se explican abajo. Sirve como punto de partida que puedes comprobar, repetir y ampliar.

| Archivo | Contenido |
|---|---|
| [informes.csv](informes.csv) | Una fila por informe: productor, título, enlace, fecha y 17 códigos `0`/`1` |
| [estadisticas.mjs](estadisticas.mjs) | Script sin dependencias que comprueba el CSV y calcula porcentajes e intervalos |

## Cómo se ejecuta

Desde esta carpeta, con Node.js 18 o posterior:

```bash
node estadisticas.mjs --verificar   # comprueba la coherencia del CSV
node estadisticas.mjs               # porcentaje de cada apartado, de más a menos frecuente
node estadisticas.mjs --por-tipo    # organismos públicos frente a proveedores
node estadisticas.mjs --atribucion  # atribución, evidencias y perfil del actor
```

El intervalo del 95 % que acompaña a cada porcentaje indica cuánto podría variar el resultado con otra muestra del mismo tamaño. Con 37 informes, el margen ronda los 15 puntos: un 70 % puede ser, en realidad, cualquier valor entre 54 % y 83 %.

## Cómo se eligieron los informes

| ID | Productor | Tipo | Listado de partida | Informes |
|---|---|---|---|---:|
| P1 | CISA y organismos asociados (avisos conjuntos `AA`) | Organismo público | [Cybersecurity Advisories](https://www.cisa.gov/news-events/cybersecurity-advisories) | 5 |
| P2 | CERT-FR (ANSSI) | CERT nacional | [Menaces et incidents](https://www.cert.ssi.gouv.fr/cti/) | 2 |
| P3 | Microsoft Threat Intelligence | Proveedor | [Blog, tema *threat intelligence*](https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/) | 5 |
| P4 | Google Threat Intelligence Group / Mandiant | Proveedor | [Blog de inteligencia de amenazas](https://cloud.google.com/blog/topics/threat-intelligence) | 5 |
| P5 | Palo Alto Networks Unit 42 | Proveedor | [Unit 42](https://unit42.paloaltonetworks.com/) | 5 |
| P6 | Cisco Talos | Proveedor | [Threat Spotlight](https://blog.talosintelligence.com/category/threat-spotlight/) | 5 |
| P7 | ESET Research | Proveedor | [ESET Research](https://www.eset.com/blog/en/research/) | 5 |
| P8 | Kaspersky (Securelist) | Proveedor | [APT reports y Malware descriptions](https://securelist.com/) | 5 |

**Regla de inclusión.** De cada listado se tomaron los informes **más recientes** cuyo tema principal fuera **una amenaza concreta**: un actor, una familia de malware o herramienta, o una campaña. Se excluyeron los anuncios de productos, las crónicas de eventos, los consejos generales, los resúmenes periódicos, las estadísticas y los análisis de tendencias que abarcan muchos actores. Una publicación en dos partes con enlaces distintos cuenta como dos informes (P8-03 y P8-04).

**Exclusiones relevantes.** En CERT-FR, cuatro de los cinco documentos más recientes no cumplían la regla: dos boletines de situación de la operación REACTIV (CTI-010 y CTI-006) y dos retornos de experiencia (CTI-008 y CTI-007). Se sustituyeron por el siguiente informe que sí la cumplía (CTI-004, sobre Turla), y por eso CERT-FR aporta dos informes y no cinco. En CISA se excluyó el aviso AA26-237A, que recoge lecciones de ejercicios y no una amenaza.

## Qué se codificó

Cada informe se leyó completo y cada apartado se codificó con `1` si aparece y `0` si no. Lo que cuenta es que el contenido esté, no que tenga un título concreto.

| Código | Apartado | Se codifica `1` si… |
|---|---|---|
| S01 | Resumen ejecutivo | Hay un resumen o una lista de hallazgos al principio, rotulado o destacado. Un primer párrafo normal no cuenta |
| S02 | Contexto | Explica antecedentes de la amenaza, del actor o de actividad previa |
| S03 | Cronología | Hay una línea de tiempo o una secuencia de al menos tres hechos fechados |
| S04 | Victimología | Indica sectores, países o tipos de víctima |
| S05 | Descripción técnica | Describe la cadena de ataque o el comportamiento del malware |
| S06 | ATT&CK | Incluye identificadores de técnica de ATT&CK (`T####`) |
| S07 | Indicadores | Incluye indicadores (hashes, IP, dominios, URL) en el texto, en un anexo o en un archivo enlazado |
| S08 | Detección | Incluye reglas o consultas: YARA, Sigma, Snort, ClamAV, KQL, SPL |
| S09 | Recomendaciones | Da medidas defensivas al lector. «Nuestros productos le protegen» no cuenta |
| S10 | Atribución a un actor | Atribuye la actividad a un actor o clúster con nombre. Nombrar solo un malware no basta |
| S11 | Atribución a un Estado | Relaciona la actividad con un Estado o un país de patrocinio. «De habla china» describe un idioma y no cuenta |
| S12 | Evidencias de la atribución | Solo si S10 = 1: explica **por qué** atribuye (infraestructura, código, herramientas, TTP, víctimas, idioma). Afirmarlo sin más es 0 |
| S13 | Perfil del actor | Describe al actor con al menos dos de estos datos: motivación, objetivos, historia, capacidades, patrón de víctimas, organización, alias |
| S14 | Confianza | Usa niveles de confianza o lenguaje estimativo explícito: *high confidence*, *likely*, *we assess*, *probablement* |
| S15 | Fuentes o método | Dice de dónde sale el análisis: respuesta a incidentes, telemetría, investigaciones policiales |
| S16 | Limitaciones | Reconoce lagunas, incógnitas o límites |
| S17 | Etiqueta de difusión | Lleva TLP u otra marca de difusión |

La columna `nota_atribucion` resume, en menos de 25 palabras, a quién se atribuye y con qué argumento, citando una frase breve del informe cuando la hay. Permite revisar los códigos S10 a S13 sin releer el informe completo.

## Límites que debes tener en cuenta

- **Tamaño.** 37 informes no representan a todo el sector. Los porcentajes describen esta muestra; los intervalos indican su imprecisión.
- **Productores.** Se eligieron ocho productores conocidos que publican en abierto. Faltan los informes de pago, que suelen ser más completos, y los de muchos otros proveedores y CERT.
- **Periodo.** Cinco meses de 2026. La práctica cambia con el tiempo: hace unos años pocos informes incluían técnicas de ATT&CK.
- **Formato.** Se codificó la publicación web. Algunos informes remiten a un documento técnico completo (P7-02, P6-04) o a indicadores solo para clientes, que no se leyeron. En esos casos, apartados como S06 o S08 pueden estar infravalorados.
- **Lectura.** Cada informe lo codificó una sola persona, con reglas escritas pero sin una segunda codificación independiente. Los casos dudosos están anotados. Los informes de Microsoft se leyeron a partir de extractos de la página, porque la descarga directa estaba bloqueada, y dos PDF de CERT-FR, mediante reconocimiento de texto. Las figuras no se analizaron.
- **Etiqueta TLP.** Las páginas web de CISA no muestran la etiqueta, aunque sus PDF suelen llevar `TLP:CLEAR`. Se codificó la página web, así que S17 está infravalorado para CISA.

## Cómo ampliarla

1. Elige un productor que no esté en la muestra y aplica la misma regla de inclusión a sus cinco informes más recientes.
2. Codifica cada informe con la tabla anterior y añade las filas al final del CSV, con identificadores `P9-01`, `P9-02`…
3. Ejecuta `node estadisticas.mjs --verificar` y corrige lo que señale.
4. Compara los porcentajes antes y después de añadir tus filas. Si cambian mucho, la muestra era demasiado pequeña para ese apartado.

Mejor todavía: pide a otra persona que codifique los mismos cinco informes sin ver tus códigos y comparad los resultados. Los apartados en los que no estéis de acuerdo indican que su definición necesita una regla más precisa.
