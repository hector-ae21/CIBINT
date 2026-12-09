# Análisis y elaboración de informes de inteligencia

[Índice de la asignatura](../../README.md) · [Definiciones de este tema](definiciones.md)

## Organización del tema

Esta página contiene la explicación principal. Los cinco ejercicios de **Operación Atalaya** se abren en los puntos indicados y se resuelven en archivos separados. Cada ejercicio incluye un enlace para regresar al apartado siguiente. El [catálogo de herramientas](herramientas.md) y las [referencias](recursos.md) amplían las explicaciones; no es necesario recorrerlos completos para continuar la lectura.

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

En el [Tema 6](../06-threat-intelligence-y-mitre-attck/README.md) se separaron indicadores, comportamientos y actores, se [relacionaron técnicas de ATT&CK](../06-threat-intelligence-y-mitre-attck/README.md#mapear-comportamientos-a-attck) solo cuando había evidencia y se vio que [perfilar un actor no equivale a atribuir](../06-threat-intelligence-y-mitre-attck/README.md#perfilado-de-actores-y-atribución). Ese trabajo produce piezas: un registro de descargas, una técnica documentada, una reivindicación atribuida a su emisor. Falta todavía la parte que pide el destinatario: **qué significa todo ello para su decisión, con qué seguridad puede afirmarse y qué conviene hacer**.

Piensa en el análisis como el momento en que te sientas con todas esas piezas y te preguntas qué explicación encaja mejor. El informe es la forma de contárselo a quien tiene que decidir. Los estudiamos juntos porque uno depende del otro: un buen análisis que nadie entiende no sirve, y un informe muy bien escrito sobre un análisis débil es más peligroso que un borrador honesto.

El objetivo de este tema es **comparar hipótesis con método, detectar los errores de razonamiento más habituales, expresar probabilidad y confianza de forma comprensible y redactar un informe adaptado a cada público**. No se trata de adivinar la respuesta correcta. Se trata de que cualquier lector pueda reconstruir por qué llegaste a ella y qué tendría que pasar para que cambiara.

| Pregunta del destinatario | Qué aporta el análisis | Qué no puede aportar |
|---|---|---|
| ¿Qué ha pasado? | La explicación mejor apoyada y las alternativas que siguen abiertas | Certeza cuando faltan datos decisivos |
| ¿Hay que actuar ya? | Prioridades justificadas por impacto y evidencia | Una decisión que corresponde al responsable |
| ¿Quién está detrás? | Lo que la evidencia permite decir sobre el actor y lo que no | Una atribución basada en un nombre o una coincidencia |
| ¿Puede volver a ocurrir? | Indicadores que conviene vigilar y condiciones que cambiarían la valoración | Una predicción sin márgenes |

El caso [Operación Atalaya](casos/operacion-atalaya/README.md#situación) plantea la publicación de documentos de **Mirto Ingeniería**, una empresa ficticia. Varias explicaciones compiten y el comité de dirección necesita una valoración antes de decidir. Los dominios `.example` y las direcciones de los rangos reservados para documentación no se consultan.

## Hechos, inferencias y supuestos

### Tres tipos de afirmación

Antes de escribir una frase en un informe, conviene saber qué tipo de afirmación es. Un **hecho** se ha comprobado en las fuentes disponibles. Una **inferencia** es una interpretación razonada a partir de hechos. Un **supuesto** se acepta provisionalmente para poder avanzar y todavía necesita comprobación.

| Afirmación | Tipo | Por qué |
|---|---|---|
| «El registro de la extranet anota 14 descargas de la cuenta `prov-nexo-02` el 14 de noviembre de 2026 entre las 02:10 y las 02:31 UTC» | Hecho | Se lee en una fuente interna autorizada con fecha y hora |
| «Las descargas no las hizo el personal de Nexo» | Inferencia | Se deduce de la respuesta de Nexo y del horario, sin observación directa |
| «La hora del registro está en UTC» | Supuesto | Se acepta para ordenar la cronología; debe confirmarlo quien administra el sistema |
| «El grupo Cobalto robó 40 GB» | Afirmación atribuida | Es lo que dice el emisor de la reivindicación; no es un hecho comprobado ni una inferencia propia |

La última fila introduce una cuarta categoría que conviene tratar aparte: la **afirmación atribuida**. Lo que dice un comunicado, un vendedor o un medio se registra como dicho por ellos. Se escribe «el emisor afirma» o «según el informe del proveedor A», nunca como un hecho del análisis.

### Redactar sin mezclar

Muchos errores de los informes no son de análisis, sino de redacción: basta un verbo para convertir una inferencia en un hecho. Fíjate en la diferencia:

| Redacción que mezcla | Redacción que separa |
|---|---|
| «Los atacantes entraron con la cuenta del proveedor» | «Las 14 descargas se hicieron con la cuenta del proveedor (hecho). Su horario y dirección de origen hacen probable que no las realizara su titular (inferencia)» |
| «La filtración es antigua» | «Cinco de los doce documentos son versiones de 2024 que ya aparecieron en la brecha de Obras Lera (hecho). Los otros siete no encajan con esa explicación» |
| «Se ha descartado al empleado» | «No consta ninguna descarga de cuentas internas en noviembre (hecho), pero el registro solo cubre la extranet (limitación)» |

Una regla práctica que te servirá en todo el curso: cada frase del análisis debe poder marcarse como hecho, inferencia, supuesto o afirmación atribuida. Si no sabes qué es, la frase todavía no está lista.

### La ausencia de evidencia

No encontrar algo también es información, pero hay que interpretarla con cuidado. La ausencia de un registro solo pesa si la fuente debería haberlo recogido. Que el inventario no muestre descargas internas tiene valor si el inventario cubre todas las vías de acceso; si solo cubre la extranet, la conclusión es más estrecha.

**Práctica 1:** [Atalaya · Hechos, inferencias y supuestos](casos/operacion-atalaya/01-hechos-inferencias-y-supuestos.md). Al terminar, regresa a [Técnicas de análisis estructurado](#técnicas-de-análisis-estructurado).

## Técnicas de análisis estructurado

Las **técnicas de análisis estructurado** son procedimientos que obligan a hacer explícito el razonamiento: qué hipótesis se comparan, con qué evidencia y con qué supuestos. No piensan por ti ni sustituyen tu criterio. Su valor está en que dejan el camino a la vista, de modo que otra persona puede revisarlo y encontrar el punto débil. Las referencias clásicas son *Psychology of Intelligence Analysis*, de Richards J. Heuer, y el manual de la CIA *A Tradecraft Primer* (2009), ambos enlazados en [recursos](recursos.md#técnicas-y-estándares-analíticos).

![Recorrido del análisis estructurado](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/07-recorrido-del-analisis.puml)

### Cronología y línea de tiempo

Ordenar los hechos en el tiempo es la técnica más sencilla y, muchas veces, la que más descubre. Una buena cronología separa para cada hito la **fecha del hecho**, la **fecha de publicación u observación** y la **fuente**, como ya se hizo en los Temas 4 y 5. Al ordenar aparecen imposibilidades: un documento modificado después de la fecha en que supuestamente se robó, o una reivindicación anterior al acceso que dice describir.

Dos precauciones: unificar la zona horaria antes de comparar y marcar la precisión de cada fecha. «Mayo de 2024» no es lo mismo que «20 de mayo de 2024 a las 09:00 UTC», y una tabla que les da el mismo aspecto induce a error.

### Árbol de hipótesis

Antes de comparar hipótesis hay que generarlas. El **árbol de hipótesis** parte de la pregunta y la divide en ramas que, juntas, cubran las explicaciones razonables. Para una publicación de documentos internos, por ejemplo:

![Árbol de hipótesis de Operación Atalaya](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/07-arbol-de-hipotesis.puml)

El árbol ayuda a no quedarse con la primera explicación y a que las hipótesis sean, en lo posible, **mutuamente excluyentes**. Si dos ramas pueden ser ciertas a la vez, conviene decidir si se tratan como una hipótesis combinada o si se separan las preguntas.

### Análisis de hipótesis en competencia (ACH)

El **ACH** (*Analysis of Competing Hypotheses*) fue propuesto por Heuer para contrarrestar la tendencia a elegir una explicación y buscar apoyos. Su idea central es contraintuitiva: **la hipótesis mejor apoyada no es la que tiene más evidencia a favor, sino la que tiene menos evidencia en contra**. Una evidencia compatible con todas las hipótesis no ayuda a elegir, por muy llamativa que sea.

| Paso | Qué se hace | Error que evita |
|---|---|---|
| 1. Hipótesis | Enumerar todas las explicaciones razonables, incluidas las incómodas | Analizar solo la primera idea |
| 2. Evidencia | Listar hechos, afirmaciones, supuestos y ausencias relevantes | Olvidar lo que no encaja o lo que falta |
| 3. Matriz | Marcar cada evidencia como consistente (C), inconsistente (I) o neutra (N) con cada hipótesis | Valorar la evidencia solo frente a la hipótesis preferida |
| 4. Diagnóstico | Señalar la evidencia que distingue entre hipótesis y apartar la que no | Dar peso a datos que todo el mundo comparte |
| 5. Conclusión provisional | Ordenar las hipótesis por evidencia inconsistente y tratar de refutar la mejor | Confirmar en lugar de poner a prueba |
| 6. Sensibilidad | Preguntar qué pasa si una evidencia o supuesto decisivo es falso | Apoyar la conclusión en un dato frágil |
| 7. Comunicación | Informar de la valoración y de las alternativas que siguen vivas | Presentar una única historia como cerrada |
| 8. Seguimiento | Fijar indicadores que obligarían a revisar | Dar por terminado un análisis que puede cambiar |

Ejemplo reducido:

| Evidencia | H-A Cuenta de tercero | H-B Persona interna | H-C Filtración antigua | ¿Diagnóstica? |
|---|---|---|---|---|
| Se publican documentos de Mirto | C | C | C | No: todas la explican |
| Un medio reproduce la reivindicación | C | C | C | No, y además depende de la primera fuente |
| Tres documentos tienen versión posterior a la brecha antigua | C | C | I | Sí: separa H-C del resto |
| Las copias llevan la marca de agua de la cuenta del tercero | C | I | I | Sí: la más útil de la tabla |

Fíjate en que las dos primeras filas son las que más aparecen en las noticias y, sin embargo, no ayudan a decidir. Las dos últimas son menos vistosas y pesan mucho más. Contar «C» es engañoso: lo que hay que leer es dónde están las «I» y cuánto se puede confiar en ellas. Esta tabla es solo un ejemplo reducido; en la práctica 2 trabajarás con la evidencia completa, que incluye supuestos capaces de mover el resultado.

El ACH no es una calculadora. Una sola inconsistencia sólida pesa más que tres débiles, y una evidencia de baja credibilidad no debería eliminar una hipótesis. Por eso se anota junto a cada fila la fuente y su credibilidad, y se revisan con especial cuidado las pocas filas que realmente discriminan.

### Comprobación de supuestos clave

Todo análisis descansa en supuestos que nadie ha escrito: que el registro está completo, que la hora es correcta, que la marca de agua solo se genera en una situación concreta. La **comprobación de supuestos clave** consiste en listarlos, preguntarse por qué se cree en cada uno, en qué circunstancias sería falso y qué cambiaría si lo fuera.

| Supuesto | ¿Por qué lo aceptamos? | ¿Podría ser falso? | Si fuera falso… |
|---|---|---|---|
| La marca de agua identifica la cuenta que descargó | Así funciona la extranet desde febrero de 2025 | Si otro proceso reutiliza copias ya marcadas | La marca indicaría posesión de la copia, no la descarga concreta |
| El registro de descargas es completo | Lo exporta el administrador | Si hay rotación o vías de acceso no registradas | La ausencia de otras descargas pierde valor |

Un supuesto es **clave** cuando su falsedad cambiaría la conclusión principal. Esos supuestos se convierten en información pendiente con nombre y responsable.

### Abogado del diablo y equipo rojo

Cuando un equipo está de acuerdo demasiado pronto, conviene encargar a alguien la tarea de **argumentar en contra**. En la técnica del **abogado del diablo**, una persona construye el mejor caso posible para la hipótesis descartada y busca evidencia que se haya interpretado con prisa. En el **análisis de equipo rojo** se intenta razonar como el adversario: qué haría, qué rastro dejaría, qué querría que creyéramos.

El objetivo no es cambiar la conclusión por sistema, sino comprobar que resiste. Si el argumento contrario obliga a reconocer una debilidad, esa debilidad va al informe como limitación.

### Indicadores de cambio

Una valoración se hace en un momento y con unos datos. Los **indicadores de cambio** son observaciones concretas que, si aparecen, obligarían a revisarla. Se redactan de forma que alguien pueda comprobar si han ocurrido:

| Si se observa… | La valoración debería… |
|---|---|
| El tercero confirma que la dirección de origen de las descargas es suya | Revisar la hipótesis de uso indebido de la cuenta y reforzar la de copias en sus sistemas |
| Se publican documentos sin marca de agua o de otro proyecto | Ampliar la búsqueda de vías de acceso |
| El emisor publica una muestra coherente con los 40 GB anunciados | Revisar la estimación de volumen |

Los indicadores de cambio cierran el ACH (paso 8) y se trasladan al informe como «próxima revisión».

**Práctica 2:** [Atalaya · Cronología y matriz ACH](casos/operacion-atalaya/02-cronologia-y-matriz-ach.md). Al terminar, regresa a [Sesgos cognitivos y contramedidas](#sesgos-cognitivos-y-contramedidas).

## Sesgos cognitivos y contramedidas

Un **sesgo cognitivo** es una tendencia de nuestra forma de pensar que desvía la interpretación siempre en la misma dirección. No es falta de inteligencia ni de honradez: le ocurre también a analistas con mucha experiencia, y empeora con la prisa, el cansancio o la presión de quien espera el informe. Heuer dedicó buena parte de su libro a mostrar que conocer un sesgo no basta para evitarlo; hacen falta procedimientos que lo contrarresten.

| Sesgo | Cómo aparece en ciberinteligencia | Contramedida |
|---|---|---|
| **Confirmación** | Tras la primera hipótesis, solo se buscan datos que la apoyan y se explica lo demás como ruido | ACH: centrarse en la evidencia inconsistente; pedir a otra persona que intente refutar |
| **Anclaje** | La primera cifra o la primera versión («40 GB», «intrusión») fija el punto de partida y las correcciones son insuficientes | Reconstruir la valoración desde la evidencia, sin la cifra inicial; escribir de dónde sale cada número |
| **Disponibilidad** | Se sobrevalora la explicación más fácil de recordar: el empleado despedido, el último incidente famoso | Generar hipótesis con un árbol antes de discutirlas; preguntar qué evidencia concreta tiene cada una |
| **Imagen especular** | Se supone que el adversario piensa y valora como nosotros («nadie se arriesgaría a esto por tan poco») | Análisis de equipo rojo; buscar comportamiento documentado del actor, no suposiciones propias |
| **Atribución prematura** | Un nombre de grupo, un idioma en el código o una herramienta conocida se toman como firma | Separar actor reivindicado, infraestructura y comportamiento; considerar la falsa bandera |
| **Autoridad de la fuente** | Se acepta una afirmación porque procede de un proveedor reputado o de un medio importante | Valorar por separado fiabilidad de la fuente y credibilidad de la afirmación (Tema 3) |
| **Repetición confundida con confirmación** | Diez publicaciones que copian un mismo aviso parecen diez fuentes | Rastrear el origen de cada afirmación y contar orígenes, no publicaciones |
| **Presión del plazo** | La necesidad de responder antes de una hora fija empuja a cerrar la hipótesis más cómoda | Entregar una valoración provisional con su confianza y sus pendientes, en lugar de una conclusión forzada |

### Falsas banderas

Una **falsa bandera** es una pista colocada deliberadamente para que se atribuya la actividad a otro. En ciberseguridad puede consistir en reutilizar código o herramientas de otro grupo, escribir comentarios en un idioma concreto o reivindicar el ataque con un nombre ajeno. El caso de **Olympic Destroyer**, que se resume en [Casos de referencia](#casos-de-referencia-y-criterio-del-analista), es el ejemplo más documentado: un rastro técnico manipulado para parecerse a otro actor.

La lección no es desconfiar de toda pista, sino recordar que **lo que el adversario puede controlar con facilidad pesa poco para atribuir**. Un nombre en una reivindicación, una cadena en el código o un idioma en un comentario se fabrican sin esfuerzo. Un patrón de comportamiento sostenido en el tiempo y observado por fuentes independientes es mucho más difícil de imitar.

### Procedimientos que ayudan

- Escribir las hipótesis **antes** de leer la reivindicación completa o la noticia.
- Registrar en la bitácora cuándo y por qué cambió la valoración; un cambio documentado es una virtud, no un error.
- Separar a quien recoge la evidencia de quien la revisa al final, cuando el equipo lo permite.
- Preguntarse ante cada conclusión: «¿Qué evidencia esperaría ver si me equivoco?», y buscarla.

**Práctica 3:** [Atalaya · Sesgos y supuestos clave](casos/operacion-atalaya/03-sesgos-y-supuestos-clave.md). Al terminar, regresa a [Probabilidad y confianza](#probabilidad-y-confianza).

## Probabilidad y confianza

### Dos preguntas distintas

Este es uno de los puntos que más cuesta al principio. Una valoración responde a dos preguntas que suelen confundirse:

- **Probabilidad:** ¿cómo de posible consideramos que algo sea cierto o vaya a ocurrir?
- **Confianza:** ¿cuánto apoyo y de qué calidad tiene esa valoración?

Se puede considerar **probable** una explicación con **confianza baja**: es la mejor disponible, pero descansa en pocas fuentes o en un supuesto sin comprobar. También se puede valorar con **confianza alta** que algo es **improbable**: hay evidencia sólida en contra. Mezclar las dos ideas en una sola palabra («es bastante seguro») priva al destinatario de información.

### Lenguaje estimativo

El **lenguaje estimativo** es el conjunto de expresiones que comunican probabilidad. El problema es que «posible», «probable» o «es de esperar» significan cosas muy distintas para cada lector. Varias comunidades de inteligencia han fijado escalas con rangos numéricos. La más citada es la de la directiva estadounidense **ICD 203** (*Analytic Standards*), enlazada en [recursos](recursos.md#técnicas-y-estándares-analíticos):

| Expresión en español | Equivalente en ICD 203 | Rango aproximado |
|---|---|---|
| Casi imposible | *almost no chance / remote* | 1–5 % |
| Muy improbable | *very unlikely / highly improbable* | 5–20 % |
| Improbable | *unlikely / improbable* | 20–45 % |
| Tan probable como improbable | *roughly even chance / roughly even odds* | 45–55 % |
| Probable | *likely / probable* | 55–80 % |
| Muy probable | *very likely / highly probable* | 80–95 % |
| Casi seguro | *almost certain / nearly certain* | 95–99 % |

La escala no cubre el 0 % ni el 100 %: si algo está comprobado, se presenta como hecho y no como probabilidad. Tampoco obliga a calcular porcentajes exactos; los rangos sirven para que autor y lector entiendan lo mismo. Lo importante es **elegir una escala, indicarla en el informe y no cambiar de vocabulario a mitad del texto**. Expresiones como «podría», «no se descarta» o «cabe la posibilidad» se evitan en las conclusiones, porque son compatibles con casi cualquier probabilidad.

### Niveles de confianza

La [plantilla del informe](../../plantillas/plantilla-informe-inteligencia.md#9-confianza-y-limitaciones) define tres niveles. Se aplican a cada valoración, no al informe entero:

| Nivel | Cuándo se justifica | Ejemplo en una campaña de *phishing* |
|---|---|---|
| **Alta** | Evidencia directa o contraste adecuado para esa afirmación, sin contradicciones decisivas pendientes | Los catorce mensajes llegaron desde el mismo servidor de envío, según las cabeceras conservadas |
| **Media** | Apoyo razonable con alguna dependencia, interpretación o carencia que puede cambiar la valoración | La página falsa estuvo activa menos de un día, según dos observaciones de terceros con horas distintas |
| **Baja** | Apoyo escaso, indirecto o contradictorio | El número total de personas que introdujeron su contraseña |

La confianza depende de la calidad y la independencia de la evidencia, de los supuestos que sostienen la valoración y de las contradicciones abiertas. No depende del número de fuentes: tres medios que reproducen un mismo aviso aportan una sola línea de evidencia.

### Cómo escribir una valoración completa

Una valoración bien redactada contiene cinco elementos: **la afirmación, su probabilidad, su confianza, el motivo y lo que la cambiaría**. Por ejemplo:

> Es **probable** que los catorce correos formen parte de una misma campaña (**confianza media**). Comparten servidor de envío, plantilla y dominio de destino; la valoración depende de que el dominio no esté alojado en un servicio compartido por otras campañas, dato que todavía no se ha comprobado.

Fíjate en que el ejemplo dice qué se afirma, cuánto de probable es, cuánta confianza merece, por qué y qué dato podría cambiarlo. En Atalaya tendrás que construir tus propias valoraciones con esa misma estructura.

Se escribe la probabilidad para la hipótesis y la confianza para la valoración, en frases claramente separadas o con la confianza entre paréntesis. Así el lector puede ver ambas sin confundirlas.

**Práctica 4:** [Atalaya · Probabilidad y confianza](casos/operacion-atalaya/04-probabilidad-y-confianza.md). Al terminar, regresa a [Estructura de un informe de inteligencia](#estructura-de-un-informe-de-inteligencia).

## Estructura de un informe de inteligencia

### Lo primero, la respuesta

Los informes de inteligencia invierten el orden habitual de un trabajo académico. No se empieza por el contexto y se termina con la conclusión: se empieza por la respuesta. Este principio se conoce como **BLUF** (*Bottom Line Up Front*, «la conclusión, al principio»). El destinatario debe saber en el primer párrafo qué se ha concluido, con qué confianza y qué se recomienda; el resto del informe sirve para que pueda comprobarlo.

### Partes del informe

La [plantilla de informe de inteligencia](../../plantillas/plantilla-informe-inteligencia.md) de la asignatura organiza el producto en doce apartados. Cada uno responde a una necesidad distinta del lector:

| Apartado de la plantilla | Para qué sirve | Error habitual |
|---|---|---|
| Portada y control | Identifica versión, corte de información y condiciones de difusión | Omitir el corte: el lector no sabe qué ha podido quedar fuera |
| 1. Resumen ejecutivo | Responde al encargo en pocas líneas con confianza, limitación principal y recomendación | Resumir el contexto en lugar de dar la conclusión |
| 2. Requerimiento | Recuerda la decisión y las preguntas que se responden | Cambiar las preguntas sin decirlo |
| 3. Alcance y condiciones | Explica qué se pudo hacer y qué no | Presentar como resultado negativo lo que estaba fuera del alcance |
| 4. Contexto y cronología | Da al lector lo necesario para entender el problema | Convertirlo en la parte más larga |
| 5. Fuentes y método | Permite valorar de dónde salen los datos | Listar fuentes sin evaluar su dependencia |
| 6. Resultados y evidencias | Presenta lo observado antes de interpretarlo | Mezclar hallazgos con conclusiones |
| 7. Análisis | Compara explicaciones, revisa sesgos y argumenta | Repetir los resultados con otras palabras |
| 8. Amenazas, indicadores y comportamientos | Recoge lo trabajado en el Tema 6 | Incluir técnicas sin evidencia |
| 9. Confianza y limitaciones | Justifica cada valoración y lo que puede cambiarla | Una única confianza genérica para todo |
| 10. Conclusiones y recomendaciones | Responde a cada pregunta y propone acciones priorizadas | Recomendaciones vagas sin responsable ni comprobación |
| 11 y 12. Referencias y anexos | Permiten reconstruir el trabajo | Fuentes sin fecha de consulta o anexos sin relación con el cuerpo |

### Recomendaciones que se pueden cumplir

Una recomendación útil dice **qué** hacer, **quién** debería hacerlo, **con qué prioridad** y **cómo se sabrá que se ha hecho**. «Mejorar la seguridad de los proveedores» no cumple ninguna de esas condiciones. «Revocar las sesiones y restablecer las credenciales de `prov-nexo-02` y exigir MFA a las cuentas de proveedores en la extranet (responsable: equipo de identidades; antes del 21 de noviembre de 2026; comprobación: informe de configuración)» sí las cumple.

Cada recomendación se apoya en un hallazgo identificado. Si una medida es razonable pero no se deriva del análisis, se presenta como buena práctica general, separada de las recomendaciones del caso.

### Revisión por pares y control de calidad

Antes de difundir, otra persona debería leer el informe con una pregunta: **¿se sostiene cada conclusión con lo que hay escrito?** La **revisión por pares** no corrige el estilo, sino el razonamiento. Una lista de control mínima:

- ¿El resumen ejecutivo responde al encargo sin introducir hechos nuevos?
- ¿Cada valoración tiene probabilidad, confianza, motivo y limitación?
- ¿Las afirmaciones de terceros están atribuidas a su emisor?
- ¿Las alternativas descartadas se mencionan con el motivo?
- ¿Las recomendaciones tienen responsable, prioridad y comprobación?
- ¿Las fechas tienen zona horaria y el corte está indicado?
- ¿Los indicadores están neutralizados y no hay datos personales innecesarios?
- ¿La etiqueta de difusión corresponde al contenido más sensible del informe?

Trabajar el informe en Markdown con control de versiones facilita esta revisión: los comentarios quedan asociados a líneas concretas y los cambios se pueden comparar. El [catálogo de herramientas](herramientas.md#markdown-y-control-de-versiones-escribir-y-revisar-el-informe) explica el procedimiento.

## Qué incluyen los informes profesionales

### Una muestra medida

La plantilla de la asignatura dice qué **debería** tener un informe. Para saber qué **tienen** los informes que publican los equipos profesionales, se analizó una muestra de **37 informes públicos** sobre amenazas concretas, publicados entre el 13 de julio y el 8 de diciembre de 2026 por ocho productores: dos organismos públicos (los avisos conjuntos de CISA y los informes de CERT-FR) y seis proveedores (Microsoft, Google Threat Intelligence Group / Mandiant, Unit 42, Cisco Talos, ESET y Kaspersky). En cada informe se anotó si aparecían 17 apartados, con reglas escritas para decidir los casos dudosos.

Los datos, el libro de códigos, los límites y el script que calcula los porcentajes están en la [carpeta de la muestra](../08-herramientas-y-automatizacion/muestra-informes/README.md), dentro del Tema 8, donde se usan como ejemplo de un análisis reproducible. Ten presentes dos límites desde el principio:
- **La muestra es pequeña.** Con 37 informes, cada porcentaje puede desviarse unos 15 puntos del valor real.
- **Solo incluye informes gratuitos publicados en la web.** Los informes de pago y los documentos técnicos completos que algunas publicaciones enlazan no se analizaron.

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

Tres lecturas útiles para tu propio trabajo:

- **Lo más frecuente** es contar qué pasó con detalle técnico, decir de dónde sale el análisis y graduar la certeza. Más de ocho de cada diez informes usan fórmulas como «evaluamos con confianza alta» o «probablemente» en lugar de limitarse a afirmar. Es lo que el apartado [Probabilidad y confianza](#probabilidad-y-confianza) te pide hacer.
- **Las limitaciones aparecen en dos de cada tres informes.** Decir lo que no se sabe es una práctica profesional habitual, no una debilidad del informe.
- **Lo menos frecuente** tiene explicación. Muchas publicaciones web prescinden de la etiqueta TLP porque son públicas por definición, y las reglas de detección suelen distribuirse aparte, en repositorios o solo para clientes. Los identificadores de ATT&CK aparecen en menos de la mitad: muchos informes describen los comportamientos sin mapearlos, y ese mapeo queda para quien los lee, como harás en el Tema 6 o en la A05.

### Atribución de evidencias y perfil del actor

La atribución es el apartado en el que más se nota la diferencia entre afirmar y argumentar. En la muestra:

| Relación | Informes | % |
|---|---:|---:|
| Atribuyen la actividad a un actor o clúster con nombre | 26 de 37 | 70 % |
| De ellos, **explican las evidencias** en que se basa la atribución | 20 de 26 | 77 % |
| De ellos, **incluyen un perfil del actor** | 24 de 26 | 92 % |
| De ellos, la relacionan además con un **Estado** | 14 de 26 | 54 % |
| De ellos, expresan **confianza** explícita | 23 de 26 | 88 % |

Es decir: **tres de cada diez informes no atribuyen**, y lo dicen abiertamente («Microsoft has not attributed this activity to a named threat actor»; «we lack sufficient information»). Cuando atribuyen, casi siempre acompañan el nombre con un perfil, y tres de cada cuatro explican por qué. De los seis que atribuyen sin explicar el fundamento, tres son avisos de CISA que se apoyan en investigaciones policiales que no publican, y los otros tres son artículos de proveedores que dan por conocida la atribución de actores sobre los que ya habían escrito. En esos casos, la confianza que merece la atribución depende de la autoridad de quien firma, no de lo que puedes comprobar tú: anótalo así al citarla.

Las evidencias que aparecen en la muestra coinciden con las que estudiaste en el [Tema 6](../06-threat-intelligence-y-mitre-attck/README.md#qué-es-atribuir-y-qué-evidencias-se-usan):

| Tipo de evidencia | Cómo se formula en la muestra |
|---|---|
| Infraestructura compartida | Reutilización de los mismos proveedores de alojamiento o del mismo servidor de mando y control |
| Herramientas o código | Uso de un componente «ya atribuido» al grupo o de un cargador documentado antes |
| TTP | Herramientas y procedimientos que «se alinean» con actividad anterior del grupo |
| Víctimas y objetivos | Elección de objetivos coherente con las prioridades de inteligencia de un Estado |
| Idioma, horario y artefactos | Cadenas en un idioma, horario laboral compatible con una zona horaria, envíos de muestras desde un país |
| Indicios combinados | CERT-FR habla de un *faisceau d'indices*: varias pistas débiles que, juntas, sostienen la atribución |

Fíjate en el último tipo. Los informes mejor argumentados no se apoyan en una sola pista, sino en varias de naturaleza distinta, y separan los niveles: atribuyen al clúster con más confianza que al Estado. Un ejemplo de la muestra, de Cisco Talos: «Talos assesses with medium confidence», con las pruebas enumeradas a continuación (acceso a infraestructura, artefactos lingüísticos, envíos de muestras y análisis del horario de trabajo).

![Cómo se escribe una atribución](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/07-argumento-de-atribucion.puml)

Para escribir la atribución en tu informe, sigue el mismo orden:

1. **Qué se atribuye**: la actividad concreta, no el caso entero.
2. **A quién y en qué nivel**: clúster, grupo conocido u organización, y si procede, Estado. Usa el nombre de tu fuente y menciona sus equivalencias.
3. **Con qué evidencias**: al menos dos de tipos distintos, con su referencia.
4. **Con qué confianza**: separada para cada nivel.
5. **Qué la debilitaría**: la evidencia que, si apareciera, te haría cambiar de opinión, y si cabe una falsa bandera.

Y si no atribuyes, dilo como lo hacen los profesionales: qué se sabe del actor, por qué no basta para atribuir y qué dato lo permitiría.

El **perfil del actor** aparece en el 68 % de los informes, y en casi todos los que atribuyen. Los datos que más se repiten son la motivación (espionaje o beneficio económico), el periodo de actividad («activo desde al menos 2023»), los alias de otros proveedores, el patrón de víctimas y la forma de organizarse, por ejemplo un ransomware como servicio con afiliados. Es la [ficha del actor del Tema 6](../06-threat-intelligence-y-mitre-attck/README.md#la-ficha-de-un-actor) resumida en un párrafo.

### Organismos públicos y proveedores

Los dos tipos de productor escriben para lectores distintos, y se nota:

| Apartado | Organismos públicos (7) | Proveedores (30) |
|---|---:|---:|
| Indicadores de compromiso | 43 % | 93 % |
| Reglas o consultas de detección | 0 % | 40 % |
| Limitaciones declaradas | 29 % | 77 % |
| Victimología | 100 % | 77 % |
| Atribución a un Estado | 57 % | 33 % |
| Etiqueta de difusión | 29 % | 0 % |

Los proveedores escriben para equipos técnicos que van a buscar la amenaza en sus sistemas: aportan indicadores, reglas y lo que no han podido ver. Los organismos públicos escriben para que las organizaciones actúen y para fijar una posición: describen a quién se ataca, recomiendan medidas y atribuyen a Estados con el respaldo de investigaciones que no publican. Con solo siete informes públicos, toma estas diferencias como pista, no como regla.

### Qué llevarte a tu informe

| Práctica profesional | Frecuencia en la muestra | En tu informe |
|---|---:|---|
| Graduar la certeza | 84 % | Obligatorio: probabilidad y confianza en cada valoración (apartado 9) |
| Decir de dónde sale el análisis | 89 % | Obligatorio: fuentes y método (apartado 5) |
| Declarar las limitaciones | 68 % | Obligatorio: lo que no sabes condiciona lo que concluyes |
| Explicar la base de una atribución | 77 % de los que atribuyen | Obligatorio si atribuyes; si no, explica por qué no |
| Resumen al principio | 57 % | Obligatorio en la asignatura: el lector decide en el primer párrafo |
| Etiqueta de difusión | 5 % | Obligatoria en la asignatura, aunque la mayoría de publicaciones web la omitan |

Que un apartado sea poco frecuente en la web no significa que sobre. Una publicación abierta no tiene un destinatario concreto ni condiciones de difusión que fijar; tu informe sí, y por eso el resumen ejecutivo y la etiqueta son obligatorios en él.

## Comunicación a públicos técnico y ejecutivo

### Mismos hechos, distinta selección

Un informe suele tener al menos dos lectores. El **público ejecutivo** (dirección, responsables de negocio, comité) necesita entender impacto, opciones y decisión. El **público técnico** (equipos de identidades, sistemas, respuesta) necesita el detalle suficiente para actuar y comprobar. Los hechos no cambian; cambian la selección, el orden y el vocabulario.

| Aspecto | Para el público ejecutivo | Para el público técnico |
|---|---|---|
| Primera frase | Qué ha pasado y qué decisión requiere | Qué se observó, dónde y cuándo |
| Extensión | Una página o menos | La necesaria para reproducir y actuar |
| Vocabulario | Sin siglas o con su explicación | Identificadores, técnicas e indicadores |
| Incertidumbre | Probabilidad y confianza en palabras claras | Además, la evidencia concreta y su credibilidad |
| Recomendaciones | Decisiones y responsables | Acciones concretas, configuración y verificación |
| Anexos | Rara vez los lee | Los necesita: registros, indicadores, técnicas |

Ejemplo con el mismo hallazgo:

| Versión ejecutiva | Versión técnica |
|---|---|
| «Los documentos publicados proceden de nuestra extranet de proyectos y todos llevan la marca de la cuenta de un proveedor de documentación. Todavía no sabemos si esa cuenta se usó sin su permiso o si las copias salieron de los sistemas del propio proveedor. En los dos casos conviene cortar ese acceso de inmediato y exigir doble factor a todos los proveedores. La revisión de otros sistemas sigue abierta» | «Los 12 documentos de la publicación ATA-F02 llevan la marca de agua `prov-nexo-02 2026-11-14` (ATA-E05). El registro ATA-F05 anota 14 descargas de esa cuenta entre las 02:10 y las 02:31 UTC desde `203.0.113[.]45` (ATA-E07). Está pendiente que Nexo confirme si esa dirección le pertenece (ATA-E18). Nexo afirma que la cuenta no tenía MFA (ATA-E09). Acciones: revocar sesiones, restablecer credenciales, exigir MFA y revisar las otras dos descargas no publicadas» |

La versión ejecutiva no es una versión «simplificada» que pierde rigor: conserva la probabilidad, la confianza y la limitación. Lo que deja fuera son los detalles que ese lector no necesita para decidir.

### Difusión y etiquetas

Antes de enviar, se decide con quién puede compartirse cada parte. El **TLP** (*Traffic Light Protocol*), explicado en el [Tema 2](../02-marco-legal-etica-y-opsec/README.md#compartir-lo-que-se-sabe), fija esas condiciones con etiquetas como `TLP:CLEAR`, `TLP:GREEN`, `TLP:AMBER`, `TLP:AMBER+STRICT` y `TLP:RED`. Dos criterios prácticos:

- La etiqueta del documento corresponde a su parte **más sensible**. Si un anexo técnico contiene datos que no pueden circular, puede separarse en un documento distinto con su propia etiqueta, en lugar de restringir todo el informe.
- El TLP no sustituye otras obligaciones: protección de datos, confidencialidad contractual o instrucciones de una autoridad siguen aplicándose aunque la etiqueta permita compartir.

En la asignatura, los informes se entregan por el canal indicado en cada actividad. Una etiqueta escrita en un trabajo académico no amplía ni reduce esas condiciones.

### Comunicar la incertidumbre sin paralizar

Un destinatario que recibe «no se puede saber» no tiene nada con qué decidir. Uno que recibe «es seguro» sin serlo tomará una decisión equivocada con tranquilidad. Entre ambos extremos está el informe útil: explica qué es lo más probable, cuánta confianza merece, qué decisiones pueden tomarse ya aunque persista la duda y qué dato resolvería la incertidumbre. En Atalaya, por ejemplo, cortar el acceso del proveedor tiene sentido tanto si las descargas fueron un abuso de su cuenta como si fueron una sincronización de sus sistemas.

**Práctica 5:** [Atalaya · Informe y audiencias](casos/operacion-atalaya/05-informe-y-audiencias.md). Al terminar, regresa a [Casos de referencia y criterio del analista](#casos-de-referencia-y-criterio-del-analista).

## Casos de referencia y criterio del analista

Dos documentos públicos muestran, desde ángulos distintos, lo que se ha trabajado en el tema:

- **Olympic Destroyer (febrero y marzo de 2018).** Durante la ceremonia de inauguración de los Juegos Olímpicos de Invierno de PyeongChang, un malware destructivo afectó a sistemas de la organización. El 12 de febrero de 2018, [Cisco Talos describió su funcionamiento](https://blog.talosintelligence.com/2018/02/olympic-destroyer.html), y el 26 de febrero [analizó por qué los parecidos de código con varios grupos no permitían atribuirlo](https://blog.talosintelligence.com/2018/03/who-wasnt-responsible-for-olympic.html). El 8 de marzo, [Kaspersky documentó que una cabecera del binario había sido manipulada](https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295/) para imitar a un grupo conocido: una falsa bandera. Es el ejemplo de referencia de atribución prematura y de cómo una pista fácil de fabricar puede orientar todo un análisis.
- **Aviso conjunto AA23-320A sobre Scattered Spider (16 de noviembre de 2023, revisado el 29 de julio de 2025).** El [aviso de CISA y FBI con otros organismos](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) es un modelo de producto para varios públicos: resumen, detalles técnicos con técnicas de ATT&CK, indicadores, mitigaciones y un historial de revisiones visible. Permite estudiar cómo se atribuye a un actor sin ocultar los límites y cómo se actualiza un informe cuando cambia la información.

Conviene quedarse con una idea clave: lo que diferencia a un buen analista no es el número de técnicas que conoce, sino su disciplina: escribir las alternativas antes de enamorarse de una, buscar lo que contradice, decir con palabras precisas cuánto sabe y cuánto supone, y dar al destinatario algo con lo que pueda decidir.

El [contraste documental de casos reales](casos/casos-reales.md) propone preguntas breves sobre estas lecturas.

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

Antes de cerrar, comprueba:

- ¿Has escrito al menos tres hipótesis antes de valorar ninguna?
- ¿La conclusión principal se apoya en evidencia que discrimina, no en la que comparten todas las hipótesis?
- ¿Sabes qué supuesto, si fuera falso, cambiaría tu conclusión?
- ¿Probabilidad y confianza aparecen separadas y con la escala indicada?
- ¿El resumen ejecutivo puede leerse solo y responde a la decisión?
- ¿Otra persona ha revisado el razonamiento antes de difundirlo?

El [registro de práctica](casos/operacion-atalaya/registro-practica.md) reúne el seguimiento completo de Operación Atalaya. Tienes el vocabulario en [Definiciones](definiciones.md), el apoyo práctico en [Herramientas](herramientas.md) y los enlaces de consulta en [Recursos](recursos.md). Las actividades evaluables y las instrucciones de entrega pertenecen al repositorio del curso.

## Continuación

En el siguiente tema pasamos a [Herramientas y automatización del analista](../08-herramientas-y-automatizacion/README.md), donde se organizan las herramientas por fase del ciclo y se estudia qué partes de este trabajo conviene automatizar y cuáles deben seguir en manos del analista.

[Volver al índice de este tema](#organización-del-tema) · [Índice de la asignatura](../../README.md)
