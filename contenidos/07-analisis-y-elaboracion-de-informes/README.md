# Análisis y elaboración de informes de inteligencia

[Índice de la asignatura](../../README.md) · [Definiciones de este tema](definiciones.md)

## Organización del tema

Esta página contiene la explicación principal. Los cinco ejercicios de **Operación Atalaya** se abren en los puntos indicados y se resuelven en archivos separados. Cada ejercicio incluye un enlace para regresar al apartado siguiente. El [catálogo de herramientas](herramientas.md) y las [referencias](recursos.md) amplían las explicaciones; no es necesario recorrerlos completos para continuar la lectura.

El tema está pensado para una sesión de unas **2 horas**: unos 55 minutos de explicación y unos 65 para las cinco prácticas, de 12 a 15 minutos cada una.

1. [Objeto de estudio y alcance](#objeto-de-estudio-y-alcance)
2. [Hechos, inferencias y supuestos](#hechos-inferencias-y-supuestos)
3. [Técnicas de análisis estructurado](#técnicas-de-análisis-estructurado)
4. [Sesgos cognitivos y contramedidas](#sesgos-cognitivos-y-contramedidas)
5. [Probabilidad y confianza](#probabilidad-y-confianza)
6. [Estructura de un informe de inteligencia](#estructura-de-un-informe-de-inteligencia)
7. [Qué incluyen los informes profesionales](#qué-incluyen-los-informes-profesionales)
8. [Comunicación a públicos técnico y ejecutivo](#comunicación-a-públicos-técnico-y-ejecutivo)
9. [Casos de referencia y criterio del analista](#casos-de-referencia-y-criterio-del-analista)
10. [Una vista completa](#una-vista-completa)
11. [Continuación](#continuación)

## Objeto de estudio y alcance

En el [Tema 6](../06-threat-intelligence-y-mitre-attck/README.md) se separaron indicadores, comportamientos y actores, se [relacionaron técnicas de ATT&CK](../06-threat-intelligence-y-mitre-attck/README.md#mapear-comportamientos-a-attck) solo cuando había evidencia y se vio que [perfilar un actor no equivale a atribuir](../06-threat-intelligence-y-mitre-attck/README.md#perfilado-de-actores-y-atribución). Falta la parte que pide el destinatario: **qué significa todo ello para su decisión, con qué seguridad puede afirmarse y qué conviene hacer**.

El análisis es el momento en que te sientas con todas las piezas y te preguntas qué explicación encaja mejor; el informe es la forma de contárselo a quien decide. Van juntos: un buen análisis que nadie entiende no sirve, y un informe muy bien escrito sobre un análisis débil es más peligroso que un borrador honesto. El objetivo no es adivinar la respuesta correcta, sino que cualquier lector pueda **reconstruir por qué llegaste a ella y qué tendría que pasar para que cambiara**.

| Pregunta del destinatario | Qué aporta el análisis | Qué no puede aportar |
|---|---|---|
| ¿Qué ha pasado? | La explicación mejor apoyada y las alternativas que siguen abiertas | Certeza cuando faltan datos decisivos |
| ¿Hay que actuar ya? | Prioridades justificadas por impacto y evidencia | Una decisión que corresponde al responsable |
| ¿Quién está detrás? | Lo que la evidencia permite decir sobre el actor y lo que no | Una atribución basada en un nombre o una coincidencia |
| ¿Puede volver a ocurrir? | Indicadores que conviene vigilar y condiciones que cambiarían la valoración | Una predicción sin márgenes |

El caso [Operación Atalaya](casos/operacion-atalaya/README.md#situación) plantea la publicación de documentos de **Mirto Ingeniería**, una empresa ficticia. Varias explicaciones compiten y el comité de dirección necesita una valoración antes de decidir. Los dominios `.example` y las direcciones de los rangos reservados para documentación no se consultan.

## Hechos, inferencias y supuestos

Antes de escribir una frase en un informe, conviene saber qué tipo de afirmación es:

| Afirmación | Tipo | Por qué |
|---|---|---|
| «El registro de la extranet anota 14 descargas de la cuenta `prov-nexo-02` el 14 de noviembre de 2026 entre las 02:10 y las 02:31 UTC» | **Hecho** | Se ha comprobado en una fuente interna autorizada |
| «Las descargas no las hizo el personal de Nexo» | **Inferencia** | Interpretación razonada a partir de la respuesta de Nexo y del horario |
| «La hora del registro está en UTC» | **Supuesto** | Se acepta para avanzar; debe confirmarlo quien administra el sistema |
| «El grupo Cobalto robó 40 GB» | **Afirmación atribuida** | Es lo que dice el emisor de la reivindicación; se escribe «el emisor afirma», nunca como hecho propio |

Muchos errores de los informes no son de análisis, sino de redacción: basta un verbo para convertir una inferencia en un hecho.

| Redacción que mezcla | Redacción que separa |
|---|---|
| «Los atacantes entraron con la cuenta del proveedor» | «Las 14 descargas se hicieron con la cuenta del proveedor (hecho). Su horario y dirección de origen hacen probable que no las realizara su titular (inferencia)» |
| «Se ha descartado al empleado» | «No consta ninguna descarga de cuentas internas en noviembre (hecho), pero el registro solo cubre la extranet (limitación)» |

La segunda fila muestra también cómo tratar la **ausencia de evidencia**: no encontrar algo solo pesa si la fuente debería haberlo recogido. Una regla práctica para todo el curso: cada frase del análisis debe poder marcarse como hecho, inferencia, supuesto o afirmación atribuida. Si no sabes qué es, la frase todavía no está lista.

**Práctica 1:** [Atalaya · Hechos, inferencias y supuestos](casos/operacion-atalaya/01-hechos-inferencias-y-supuestos.md). Al terminar, regresa a [Técnicas de análisis estructurado](#técnicas-de-análisis-estructurado).

## Técnicas de análisis estructurado

Las **técnicas de análisis estructurado** obligan a hacer explícito el razonamiento: qué hipótesis se comparan, con qué evidencia y con qué supuestos. No piensan por ti; dejan el camino a la vista para que otra persona pueda encontrar el punto débil. Las referencias clásicas son *Psychology of Intelligence Analysis*, de Richards J. Heuer, y *A Tradecraft Primer* de la CIA (2009), enlazados en [recursos](recursos.md#técnicas-y-estándares-analíticos).

![Recorrido del análisis estructurado](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/07-recorrido-del-analisis.puml)

**Cronología.** Es la técnica más sencilla y a menudo la que más descubre. Para cada hito separa la fecha del hecho, la de publicación u observación y la fuente; unifica la zona horaria y marca la precisión («mayo de 2024» no es «20 de mayo de 2024, 09:00 UTC»). Al ordenar aparecen imposibilidades, como un documento modificado después de la fecha en que supuestamente se robó.

**Árbol de hipótesis.** Antes de comparar hipótesis hay que generarlas. El árbol divide la pregunta en ramas que, juntas, cubren las explicaciones razonables y, en lo posible, se excluyen entre sí:

![Árbol de hipótesis de Operación Atalaya](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/07-arbol-de-hipotesis.puml)

### Análisis de hipótesis en competencia (ACH)

El **ACH** (*Analysis of Competing Hypotheses*), propuesto por Heuer, parte de una idea contraintuitiva: **la hipótesis mejor apoyada no es la que tiene más evidencia a favor, sino la que tiene menos evidencia en contra**. Una evidencia compatible con todas las hipótesis no ayuda a elegir, por llamativa que sea.

| Paso | Qué se hace |
|---|---|
| 1. Hipótesis | Enumerar todas las explicaciones razonables, incluidas las incómodas |
| 2. Evidencia | Listar hechos, afirmaciones, supuestos y ausencias relevantes |
| 3. Matriz | Marcar cada evidencia como consistente (C), inconsistente (I) o neutra (N) con cada hipótesis |
| 4. Diagnóstico | Señalar la evidencia que distingue entre hipótesis y apartar la que no |
| 5. Conclusión provisional | Ordenar las hipótesis por evidencia inconsistente y tratar de refutar la mejor |
| 6. Sensibilidad | Preguntar qué pasa si una evidencia o supuesto decisivo es falso |
| 7. Comunicación | Informar de la valoración y de las alternativas que siguen vivas |
| 8. Seguimiento | Fijar indicadores de cambio que obligarían a revisar |

| Evidencia | H-A Cuenta de tercero | H-B Persona interna | H-C Filtración antigua | ¿Diagnóstica? |
|---|---|---|---|---|
| Se publican documentos de Mirto | C | C | C | No: todas la explican |
| Un medio reproduce la reivindicación | C | C | C | No, y además depende de la primera fuente |
| Tres documentos tienen versión posterior a la brecha antigua | C | C | I | Sí: separa H-C del resto |
| Las copias llevan la marca de agua de la cuenta del tercero | C | I | I | Sí: la más útil de la tabla |

Las dos primeras filas son las que más aparecen en las noticias y no ayudan a decidir; las dos últimas pesan mucho más. El ACH no es una calculadora: una inconsistencia sólida pesa más que tres débiles, y una evidencia poco creíble no debería eliminar una hipótesis. Por eso cada fila lleva su fuente y su credibilidad.

### Supuestos clave, abogado del diablo e indicadores de cambio

La **comprobación de supuestos clave** lista lo que el análisis da por cierto sin haberlo escrito, y pregunta por qué se cree, cuándo sería falso y qué cambiaría. Un supuesto es **clave** cuando su falsedad cambiaría la conclusión principal.

| Supuesto | ¿Por qué lo aceptamos? | ¿Podría ser falso? | Si fuera falso… |
|---|---|---|---|
| La marca de agua identifica la cuenta que descargó | Así funciona la extranet desde febrero de 2025 | Si otro proceso reutiliza copias ya marcadas | La marca indicaría posesión de la copia, no la descarga concreta |
| El registro de descargas es completo | Lo exporta el administrador | Si hay rotación o vías de acceso no registradas | La ausencia de otras descargas pierde valor |

Cuando un equipo está de acuerdo demasiado pronto, alguien hace de **abogado del diablo** y construye el mejor caso para la hipótesis descartada; en el **análisis de equipo rojo** se razona como el adversario. El objetivo es comprobar que la conclusión resiste: si aparece una debilidad, va al informe como limitación.

Los **indicadores de cambio** cierran el ACH: observaciones concretas que, si aparecen, obligarían a revisar la valoración. Por ejemplo, *si el tercero confirma que la dirección de origen de las descargas es suya*, hay que revisar la hipótesis de uso indebido de la cuenta. Pasan al informe como «próxima revisión».

**Práctica 2:** [Atalaya · Cronología y matriz ACH](casos/operacion-atalaya/02-cronologia-y-matriz-ach.md). Al terminar, regresa a [Sesgos cognitivos y contramedidas](#sesgos-cognitivos-y-contramedidas).

## Sesgos cognitivos y contramedidas

Un **sesgo cognitivo** es una tendencia que desvía la interpretación siempre en la misma dirección. Le ocurre también a analistas con experiencia y empeora con la prisa y la presión. Conocerlo no basta: hacen falta procedimientos que lo contrarresten.

| Sesgo | Cómo aparece en ciberinteligencia | Contramedida |
|---|---|---|
| **Confirmación** | Tras la primera hipótesis, solo se buscan datos que la apoyan | ACH centrado en la evidencia inconsistente; pedir a otra persona que intente refutar |
| **Anclaje** | La primera cifra («40 GB») fija el punto de partida | Reconstruir la valoración desde la evidencia y escribir de dónde sale cada número |
| **Disponibilidad** | Se prefiere la explicación más fácil de recordar: el empleado despedido, el último incidente famoso | Generar hipótesis con un árbol antes de discutirlas |
| **Imagen especular** | Se supone que el adversario piensa como nosotros | Equipo rojo; buscar comportamiento documentado del actor |
| **Atribución prematura** | Un nombre, un idioma en el código o una herramienta se toman como firma | Separar actor reivindicado, infraestructura y comportamiento; considerar la falsa bandera |
| **Autoridad de la fuente** | Se acepta algo porque lo dice un proveedor o un medio reputado | Valorar por separado fiabilidad de la fuente y credibilidad de la afirmación (Tema 3) |
| **Repetición confundida con confirmación** | Diez publicaciones que copian un aviso parecen diez fuentes | Contar orígenes, no publicaciones |
| **Presión del plazo** | La hora de entrega empuja a cerrar la hipótesis más cómoda | Entregar una valoración provisional con su confianza y sus pendientes |

Una **falsa bandera** es una pista colocada para que se atribuya la actividad a otro: código reutilizado, comentarios en un idioma o una reivindicación con nombre ajeno. **Lo que el adversario puede controlar con facilidad pesa poco para atribuir**; un patrón de comportamiento sostenido y observado por fuentes independientes es mucho más difícil de imitar.

Tres procedimientos que ayudan: escribir las hipótesis **antes** de leer la reivindicación completa; registrar en la bitácora cuándo y por qué cambió la valoración; y preguntarse ante cada conclusión «¿qué evidencia esperaría ver si me equivoco?», y buscarla.

**Práctica 3:** [Atalaya · Sesgos y supuestos clave](casos/operacion-atalaya/03-sesgos-y-supuestos-clave.md). Al terminar, regresa a [Probabilidad y confianza](#probabilidad-y-confianza).

## Probabilidad y confianza

Una valoración responde a dos preguntas que suelen confundirse:

- **Probabilidad:** ¿cómo de posible es que algo sea cierto o vaya a ocurrir?
- **Confianza:** ¿cuánto apoyo, y de qué calidad, tiene esa valoración?

Una explicación puede ser **probable** con **confianza baja** (es la mejor disponible, pero descansa en un supuesto sin comprobar), y algo puede ser **improbable** con **confianza alta**. Decir «es bastante seguro» mezcla las dos y priva al lector de información.

### Lenguaje estimativo

Palabras como «posible» o «probable» significan cosas distintas para cada lector. Por eso se usa una escala con rangos. La más citada es la de la directiva estadounidense **ICD 203**, enlazada en [recursos](recursos.md#técnicas-y-estándares-analíticos):

| Expresión en español | Equivalente en ICD 203 | Rango aproximado |
|---|---|---|
| Casi imposible | *almost no chance / remote* | 1–5 % |
| Muy improbable | *very unlikely / highly improbable* | 5–20 % |
| Improbable | *unlikely / improbable* | 20–45 % |
| Tan probable como improbable | *roughly even chance / roughly even odds* | 45–55 % |
| Probable | *likely / probable* | 55–80 % |
| Muy probable | *very likely / highly probable* | 80–95 % |
| Casi seguro | *almost certain / nearly certain* | 95–99 % |

La escala no cubre el 0 % ni el 100 %: lo comprobado se presenta como hecho. Lo importante es **indicar la escala en el informe y no cambiar de vocabulario a mitad del texto**. En las conclusiones se evitan «podría» o «no se descarta», que valen para casi cualquier probabilidad.

### Niveles de confianza

La [plantilla del informe](../../plantillas/plantilla-informe-inteligencia.md#9-confianza-y-limitaciones) define tres niveles, que se aplican a cada valoración y no al informe entero:

| Nivel | Cuándo se justifica |
|---|---|
| **Alta** | Evidencia directa o contraste adecuado, sin contradicciones decisivas pendientes |
| **Media** | Apoyo razonable con alguna dependencia, interpretación o carencia que puede cambiar la valoración |
| **Baja** | Apoyo escaso, indirecto o contradictorio |

La confianza depende de la calidad y la independencia de la evidencia, no del número de fuentes: tres medios que reproducen un mismo aviso son una sola línea de evidencia.

### Una valoración completa

Tiene cinco elementos: **la afirmación, su probabilidad, su confianza, el motivo y lo que la cambiaría**.

> Es **probable** que los catorce correos formen parte de una misma campaña (**confianza media**). Comparten servidor de envío, plantilla y dominio de destino; la valoración depende de que el dominio no esté alojado en un servicio compartido por otras campañas, dato que todavía no se ha comprobado.

**Práctica 4:** [Atalaya · Probabilidad y confianza](casos/operacion-atalaya/04-probabilidad-y-confianza.md). Al terminar, regresa a [Estructura de un informe de inteligencia](#estructura-de-un-informe-de-inteligencia).

## Estructura de un informe de inteligencia

Los informes de inteligencia empiezan por la respuesta. Es el principio **BLUF** (*Bottom Line Up Front*, «la conclusión, al principio»): en el primer párrafo el destinatario sabe qué se ha concluido, con qué confianza y qué se recomienda; el resto sirve para que pueda comprobarlo.

La [plantilla de informe de inteligencia](../../plantillas/plantilla-informe-inteligencia.md) de la asignatura tiene doce apartados:

| Apartado de la plantilla | Para qué sirve | Error habitual |
|---|---|---|
| Portada y control | Versión, corte de información y condiciones de difusión | Omitir el corte |
| 1. Resumen ejecutivo | Responder al encargo con confianza, limitación principal y recomendación | Resumir el contexto en lugar de dar la conclusión |
| 2. Requerimiento | Recordar la decisión y las preguntas | Cambiar las preguntas sin decirlo |
| 3. Alcance y condiciones | Qué se pudo hacer y qué no | Presentar como resultado negativo lo que estaba fuera del alcance |
| 4. Contexto y cronología | Lo necesario para entender el problema | Convertirlo en la parte más larga |
| 5. Fuentes y método | De dónde salen los datos | Listar fuentes sin evaluar su dependencia |
| 6. Resultados y evidencias | Lo observado, antes de interpretarlo | Mezclar hallazgos con conclusiones |
| 7. Análisis | Comparar explicaciones y argumentar | Repetir los resultados con otras palabras |
| 8. Amenazas, indicadores y comportamientos | Lo trabajado en el Tema 6 | Incluir técnicas sin evidencia |
| 9. Confianza y limitaciones | Justificar cada valoración | Una única confianza genérica |
| 10. Conclusiones y recomendaciones | Responder a cada pregunta y proponer acciones | Recomendaciones sin responsable ni comprobación |
| 11 y 12. Referencias y anexos | Reconstruir el trabajo | Fuentes sin fecha de consulta |

Una **recomendación** útil dice qué hacer, quién, con qué prioridad y cómo se sabrá que se ha hecho. «Mejorar la seguridad de los proveedores» no cumple nada de eso; «revocar las sesiones de `prov-nexo-02` y exigir MFA a las cuentas de proveedores (equipo de identidades; antes del 21 de noviembre de 2026; comprobación: informe de configuración)» sí. Cada recomendación se apoya en un hallazgo.

### Revisión por pares

Antes de difundir, otra persona revisa el razonamiento, no el estilo. Lista de control mínima:

- ¿El resumen ejecutivo responde al encargo sin introducir hechos nuevos?
- ¿Cada valoración tiene probabilidad, confianza, motivo y limitación?
- ¿Las afirmaciones de terceros están atribuidas a su emisor?
- ¿Las alternativas descartadas se mencionan con el motivo?
- ¿Las recomendaciones tienen responsable, prioridad y comprobación?
- ¿Las fechas tienen zona horaria y el corte está indicado?
- ¿Los indicadores están neutralizados y no hay datos personales innecesarios?
- ¿La etiqueta de difusión corresponde a la parte más sensible?

Trabajar en Markdown con control de versiones facilita la revisión, como explica el [catálogo de herramientas](herramientas.md#markdown-y-control-de-versiones-escribir-y-revisar-el-informe).

## Qué incluyen los informes profesionales

### Una muestra medida

La plantilla dice qué **debería** tener un informe. Para saber qué **tienen** los informes profesionales se analizaron **37 informes públicos** sobre amenazas concretas, publicados entre el 13 de julio y el 8 de diciembre de 2026 por ocho productores: dos organismos públicos (avisos conjuntos de CISA e informes de CERT-FR) y seis proveedores (Microsoft, Google Threat Intelligence Group / Mandiant, Unit 42, Cisco Talos, ESET y Kaspersky). En cada uno se anotó si aparecían 17 apartados, con reglas escritas para los casos dudosos. Los datos y el método están en la [carpeta de la muestra](../08-herramientas-y-automatizacion/muestra-informes/README.md) del Tema 8.

Los datos se recogieron de las páginas web públicas de cada productor: sus blogs de investigación, en el caso de los proveedores, y los avisos y boletines publicados, en el de los organismos. De cada uno se tomaron los informes más recientes que trataran una amenaza concreta, y cada informe se leyó completo para anotar qué apartados incluía.

### De más a menos frecuente

| Apartado | Informes que lo incluyen | % | |
|---|---:|---:|---|
| Descripción técnica de la cadena o del malware | 37 de 37 | 100 % | `████████████████████` |
| Fuentes o método del análisis | 33 de 37 | 89 % | `██████████████████··` |
| Indicadores de compromiso | 31 de 37 | 84 % | `█████████████████···` |
| Confianza o lenguaje estimativo explícito | 31 de 37 | 84 % | `█████████████████···` |
| Victimología: sectores, países, tipo de víctima | 30 de 37 | 81 % | `████████████████····` |
| Contexto o antecedentes | 26 de 37 | 70 % | `██████████████······` |
| **Atribución a un actor o clúster** | 26 de 37 | 70 % | `██████████████······` |
| **Perfil del actor** | 25 de 37 | 68 % | `██████████████······` |
| Limitaciones o lagunas declaradas | 25 de 37 | 68 % | `██████████████······` |
| Recomendaciones o mitigaciones | 24 de 37 | 65 % | `█████████████·······` |
| Cronología | 23 de 37 | 62 % | `████████████········` |
| Resumen ejecutivo o hallazgos clave | 21 de 37 | 57 % | `███████████·········` |
| **Evidencias que sostienen la atribución** | 20 de 37 | 54 % | `███████████·········` |
| Técnicas de ATT&CK con identificador | 16 de 37 | 43 % | `█████████···········` |
| **Atribución a un Estado o país** | 14 de 37 | 38 % | `████████············` |
| Reglas o consultas de detección | 12 de 37 | 32 % | `██████··············` |
| Etiqueta de difusión (TLP) | 2 de 37 | 5 % | `█···················` |

- **Lo más frecuente** es contar qué pasó con detalle técnico, decir de dónde sale el análisis y graduar la certeza: más de ocho de cada diez informes usan fórmulas como «evaluamos con confianza alta» o «probablemente».
- **Las limitaciones aparecen en dos de cada tres.** Decir lo que no se sabe es práctica profesional, no una debilidad.
- **Lo menos frecuente tiene explicación.** Las publicaciones web son públicas por definición y prescinden del TLP; las reglas de detección suelen distribuirse aparte; y muchos informes describen comportamientos sin mapearlos a ATT&CK, un trabajo que queda para quien los lee.

### Lo que dice un estudio publicado

Un equipo de investigadores de universidades de Corea del Sur y Estados Unidos analizó **1.509 informes técnicos sobre grupos APT** publicados por proveedores entre 2014 y 2023, en el estudio *A Decade-long Landscape of Advanced Persistent Threats* (Yuldoshkhujaev, Jeon, Kim, Nikiforakis y Koo), presentado en la conferencia ACM CCS en octubre de 2025 y enlazado en [recursos](recursos.md#estudios-sobre-informes-de-inteligencia). Los informes proceden de tres colecciones públicas que los reúnen. Los identificadores (CVE, técnicas de ATT&CK y reglas YARA) se extrajeron con reglas automáticas; el resto de elementos, con un modelo de lenguaje cuyos resultados se compararon a mano con unos 120 informes.

| Elemento | Informes que lo incluyen | % |
|---|---:|---:|
| Malware utilizado | 1.287 de 1.509 | 85,3 % |
| Sector de las víctimas | 1.228 de 1.509 | 81,4 % |
| Vector de ataque | 1.186 de 1.509 | 78,6 % |
| **Actor al que se atribuye la actividad** | 1.089 de 1.509 | 72,2 % |
| País de las víctimas | 886 de 1.509 | 58,7 % |
| Vulnerabilidades con identificador CVE | 416 de 1.509 | 27,6 % |
| Duración del ataque | 235 de 1.509 | 15,6 % |
| Técnicas de ATT&CK con identificador | 175 de 1.509 | 11,6 % |
| Reglas YARA | 131 de 1.509 | 8,7 % |

Las dos fuentes coinciden en lo esencial: unos **siete de cada diez informes atribuyen** la actividad a un actor (72 % en el estudio, 70 % en nuestra muestra) y unos ocho de cada diez describen a quién se ataca. La diferencia más llamativa está en ATT&CK: el 11,6 % de los informes de 2014 a 2023 frente al 43 % de los de 2026. Es razonable pensar que el mapeo se ha generalizado en los últimos años, pero las dos muestras no se construyeron igual (el estudio solo incluye informes sobre APT y usa otro método de lectura), así que la comparación sirve como indicio.

### Atribución de evidencias y perfil del actor

| Relación | Informes | % |
|---|---:|---:|
| Atribuyen la actividad a un actor o clúster con nombre | 26 de 37 | 70 % |
| De ellos, **explican las evidencias** en que se basa la atribución | 20 de 26 | 77 % |
| De ellos, **incluyen un perfil del actor** | 24 de 26 | 92 % |
| De ellos, la relacionan además con un **Estado** | 14 de 26 | 54 % |
| De ellos, expresan **confianza** explícita | 23 de 26 | 88 % |

**Tres de cada diez informes no atribuyen**, y lo dicen abiertamente («Microsoft has not attributed this activity to a named threat actor»). Cuando atribuyen, casi siempre añaden un perfil, y tres de cada cuatro explican por qué. Los seis que no lo explican son avisos de CISA apoyados en investigaciones policiales no publicadas y artículos que dan por conocida una atribución anterior: en esos casos la confianza depende de la autoridad de quien firma, no de lo que puedes comprobar tú, y así hay que anotarlo al citarla.

Las evidencias que aparecen coinciden con las del [Tema 6](../06-threat-intelligence-y-mitre-attck/README.md#qué-es-atribuir-y-qué-evidencias-se-usan): **infraestructura compartida**, **herramientas o código** ya atribuidos, **TTP** que «se alinean» con actividad anterior, **víctimas** coherentes con las prioridades de un Estado, e **idioma, horario y artefactos**. Los informes mejor argumentados combinan varias de tipos distintos (CERT-FR lo llama *faisceau d'indices*) y atribuyen al clúster con más confianza que al Estado. Un ejemplo, de Cisco Talos: «Talos assesses with medium confidence», seguido de las pruebas (infraestructura, artefactos lingüísticos, envíos de muestras y horario de trabajo).

![Cómo se escribe una atribución](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/07-argumento-de-atribucion.puml)

Para escribir la atribución en tu informe:

1. **Qué se atribuye**: la actividad concreta, no el caso entero.
2. **A quién y en qué nivel**: clúster, grupo u organización y, si procede, Estado, con las equivalencias de nombre.
3. **Con qué evidencias**: al menos dos de tipos distintos, con su referencia.
4. **Con qué confianza**: separada para cada nivel.
5. **Qué la debilitaría**: la evidencia que te haría cambiar de opinión, y si cabe una falsa bandera.

Si no atribuyes, dilo como los profesionales: qué se sabe del actor, por qué no basta y qué dato lo permitiría. El **perfil del actor** (68 % de la muestra) resume en un párrafo la [ficha del actor del Tema 6](../06-threat-intelligence-y-mitre-attck/README.md#la-ficha-de-un-actor): motivación, periodo de actividad, alias, patrón de víctimas y forma de organizarse.

**Organismos públicos y proveedores.** Los 30 informes de proveedores, escritos para equipos técnicos, incluyen más indicadores (93 % frente a 43 %), reglas de detección (40 % frente a 0 %) y limitaciones (77 % frente a 29 %). Los 7 de organismos públicos describen siempre a quién se ataca (100 % frente a 77 %) y atribuyen más a Estados (57 % frente a 33 %). Con solo siete informes públicos, tómalo como pista, no como regla.

**Qué llevarte a tu informe.** Graduar la certeza, decir de dónde sale el análisis, declarar las limitaciones y explicar la base de una atribución son prácticas mayoritarias y obligatorias en la asignatura. El resumen al principio (57 %) y la etiqueta de difusión (5 %) son menos frecuentes en la web, pero tu informe sí tiene un destinatario y unas condiciones de difusión, y por eso también son obligatorios.

## Comunicación a públicos técnico y ejecutivo

Un informe suele tener dos lectores. El **público ejecutivo** necesita entender impacto, opciones y decisión; el **público técnico**, el detalle suficiente para actuar y comprobar. Los hechos no cambian; cambian la selección, el orden y el vocabulario.

| Aspecto | Para el público ejecutivo | Para el público técnico |
|---|---|---|
| Primera frase | Qué ha pasado y qué decisión requiere | Qué se observó, dónde y cuándo |
| Extensión | Una página o menos | La necesaria para reproducir y actuar |
| Vocabulario | Sin siglas o con su explicación | Identificadores, técnicas e indicadores |
| Incertidumbre | Probabilidad y confianza en palabras claras | Además, la evidencia concreta y su credibilidad |
| Recomendaciones | Decisiones y responsables | Acciones concretas, configuración y verificación |

| Versión ejecutiva | Versión técnica |
|---|---|
| «Los documentos publicados proceden de nuestra extranet de proyectos y todos llevan la marca de la cuenta de un proveedor de documentación. Todavía no sabemos si esa cuenta se usó sin su permiso o si las copias salieron de los sistemas del propio proveedor. En los dos casos conviene cortar ese acceso de inmediato y exigir doble factor a todos los proveedores. La revisión de otros sistemas sigue abierta» | «Los 12 documentos de la publicación ATA-F02 llevan la marca de agua `prov-nexo-02 2026-11-14` (ATA-E05). El registro ATA-F05 anota 14 descargas de esa cuenta entre las 02:10 y las 02:31 UTC desde `203.0.113[.]45` (ATA-E07). Está pendiente que Nexo confirme si esa dirección le pertenece (ATA-E18). Nexo afirma que la cuenta no tenía MFA (ATA-E09). Acciones: revocar sesiones, restablecer credenciales, exigir MFA y revisar las otras dos descargas no publicadas» |

La versión ejecutiva no pierde rigor: conserva la probabilidad, la confianza y la limitación, y deja fuera lo que ese lector no necesita. Fíjate también en cómo comunica la incertidumbre sin paralizar: cortar el acceso tiene sentido sea cual sea la explicación que resulte cierta.

**Difusión.** El **TLP**, explicado en el [Tema 2](../02-marco-legal-etica-y-opsec/README.md#compartir-lo-que-se-sabe), fija con quién puede compartirse el informe. La etiqueta corresponde a su parte **más sensible**; si un anexo no puede circular, se separa con su propia etiqueta. El TLP no sustituye otras obligaciones, como la protección de datos. En la asignatura, los informes se entregan por el canal de cada actividad, sea cual sea la etiqueta escrita.

**Práctica 5:** [Atalaya · Informe y audiencias](casos/operacion-atalaya/05-informe-y-audiencias.md). Al terminar, regresa a [Casos de referencia y criterio del analista](#casos-de-referencia-y-criterio-del-analista).

## Casos de referencia y criterio del analista

- **Olympic Destroyer (febrero y marzo de 2018).** Un malware destructivo afectó a la organización de los Juegos Olímpicos de Invierno de PyeongChang. Cisco Talos [describió su funcionamiento](https://blog.talosintelligence.com/2018/02/olympic-destroyer.html) el 12 de febrero y el 26 de febrero [explicó por qué los parecidos de código con varios grupos no permitían atribuirlo](https://blog.talosintelligence.com/2018/03/who-wasnt-responsible-for-olympic.html). El 8 de marzo, [Kaspersky documentó una cabecera manipulada](https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295/) para imitar a un grupo conocido. Es el ejemplo de referencia de falsa bandera y de atribución prematura.
- **Aviso conjunto AA23-320A sobre Scattered Spider (16 de noviembre de 2023, revisado el 29 de julio de 2025).** El [aviso de CISA y FBI](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) es un modelo de producto para varios públicos: resumen, técnicas de ATT&CK, indicadores, mitigaciones e historial de revisiones visible.

Lo que diferencia a un buen analista no es cuántas técnicas conoce, sino su disciplina: escribir las alternativas antes de enamorarse de una, buscar lo que contradice, decir con precisión cuánto sabe y cuánto supone, y dar al destinatario algo con lo que decidir. El [contraste documental de casos reales](casos/casos-reales.md) propone preguntas breves sobre estas lecturas.

## Una vista completa

| Resultado del trabajo | Contenido mínimo |
|---|---|
| Cronología | Fecha del hecho, publicación u observación, fuente y precisión, en una única zona horaria |
| Matriz ACH | Hipótesis, evidencias con fuente y credibilidad, marcas C/I/N y evidencia diagnóstica señalada |
| Supuestos clave | Supuesto, motivo, condición en que sería falso, efecto y responsable de comprobarlo |
| Valoraciones | Afirmación, probabilidad, confianza, motivo y limitación |
| Atribución, si procede | Qué se atribuye, a quién y en qué nivel, evidencias de al menos dos tipos, confianza por nivel y qué la debilitaría |
| Informe | Resumen ejecutivo con BLUF, análisis trazable, recomendaciones con responsable y etiqueta de difusión |
| Indicadores de cambio | Observaciones concretas que obligarían a revisar |

Antes de cerrar, comprueba que escribiste al menos tres hipótesis antes de valorar ninguna, que la conclusión se apoya en evidencia que discrimina, que sabes qué supuesto la cambiaría y que probabilidad y confianza aparecen separadas.

El [registro de práctica](casos/operacion-atalaya/registro-practica.md) reúne el seguimiento completo de Operación Atalaya. Tienes el vocabulario en [Definiciones](definiciones.md), el apoyo práctico en [Herramientas](herramientas.md) y los enlaces de consulta en [Recursos](recursos.md). Las actividades evaluables y las instrucciones de entrega pertenecen al repositorio del curso.

## Continuación

En el siguiente tema pasamos a [Herramientas y automatización del analista](../08-herramientas-y-automatizacion/README.md), donde se organizan las herramientas por fase del ciclo y se estudia qué partes de este trabajo conviene automatizar y cuáles deben seguir en manos del analista.

[Volver al índice de este tema](#organización-del-tema) · [Índice de la asignatura](../../README.md)
