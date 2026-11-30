# Threat Intelligence y MITRE ATT&CK

[Índice de la asignatura](../../README.md) · [Definiciones de este tema](definiciones.md)

## Organización del tema

Esta página contiene la explicación principal. Los cinco ejercicios de **Operación Marea** se abren en los puntos indicados y se resuelven en archivos separados. Cada ejercicio incluye un enlace para regresar al apartado siguiente. El [catálogo de herramientas](herramientas.md) y las [referencias](recursos.md) amplían las explicaciones; no es necesario recorrerlos completos para continuar la lectura.

1. [Objeto de estudio y alcance](#objeto-de-estudio-y-alcance)
2. [Threat Intelligence: niveles, requerimientos y productos](#threat-intelligence-niveles-requerimientos-y-productos)
3. [Indicadores de compromiso](#indicadores-de-compromiso)
4. [Fuentes de Threat Intelligence y su evaluación](#fuentes-de-threat-intelligence-y-su-evaluación)
5. [Tácticas, técnicas y procedimientos](#tácticas-técnicas-y-procedimientos)
6. [El marco MITRE ATT&CK](#el-marco-mitre-attck)
7. [Mapear comportamientos a ATT&CK](#mapear-comportamientos-a-attck)
8. [ATT&CK Navigator: capas y comparación](#attck-navigator-capas-y-comparación)
9. [Perfilado de actores y atribución](#perfilado-de-actores-y-atribución)
10. [Casos de referencia](#casos-de-referencia)
11. [Una vista completa](#una-vista-completa)
12. [Continuación](#continuación)

## Objeto de estudio y alcance

Una empresa recibe un boletín sobre una campaña que afecta a su sector. Contiene una lista de dominios, direcciones y huellas de archivos, una descripción de cómo actúan los atacantes y una frase sobre quién podría estar detrás. Al mismo tiempo, su centro de operaciones de seguridad ha visto un correo sospechoso, una ejecución de PowerShell y un acceso extraño al correo web. Las preguntas aparecen enseguida: ¿qué de todo esto nos afecta?, ¿qué bloqueamos?, ¿qué detección falló?, ¿importa quién es el atacante?

La **Threat Intelligence**, o inteligencia de amenazas, responde a esas preguntas aplicando el ciclo de inteligencia del [Tema 1](../01-fundamentos-y-ciclo-de-inteligencia/README.md) a las amenazas que pueden afectar a una organización. No consiste en acumular listas de indicadores, sino en dar contexto a los datos para que alguien pueda decidir: qué vigilar, qué proteger primero, qué detección construir o qué contar a la dirección.

En este tema aprenderás a **distinguir indicadores de comportamientos, a describir esos comportamientos con un lenguaje común y a valorar qué puede afirmarse sobre quien los realiza**. Ese lenguaje común será MITRE ATT&CK, el marco de referencia más extendido para describir cómo actúan los atacantes. El tema no requiere analizar malware, visitar infraestructura de atacantes ni descargar muestras: todo el trabajo se hace con informes, registros y referencias públicas.

El caso [Operación Marea](casos/operacion-marea/README.md#situación) plantea un intento de fraude en **Garza Suministros**, una distribuidora ficticia. Los dominios `.example` y las direcciones del expediente pertenecen a intervalos reservados para documentación y no se consultan.

## Threat Intelligence: niveles, requerimientos y productos

### Los cuatro niveles aplicados a amenazas

El Tema 1 presentó los niveles **estratégico, operacional, táctico y técnico**. En Threat Intelligence se aplican igual, pero cada uno tiene productos y destinatarios propios:

| Nivel | Pregunta que responde | Producto habitual | Destinatario | Ejemplo en un boletín sectorial |
|---|---|---|---|---|
| Estratégico | ¿Qué amenazas importan a la organización y cómo evolucionan? | Informe de panorama, evaluación de riesgo, nota para la dirección | Dirección, comité de riesgos | «Los fraudes en pagos contra distribuidoras sanitarias han crecido y afectan a la relación con clientes» |
| Operacional | ¿Qué campaña está en marcha, contra quién y con qué objetivo? | Informe de campaña, alerta temprana | Responsables de seguridad y respuesta | «Tres entidades afectadas entre el 17 y el 19 de noviembre de 2026» |
| Táctico | ¿Cómo actúan los atacantes? | Descripción de TTP, capa de ATT&CK, recomendaciones de detección | SOC, equipos de detección y arquitectura | «El acceso directo lanza PowerShell con un comando codificado» |
| Técnico | ¿Qué datos concretos permiten buscar o bloquear? | Lista de indicadores, reglas, firmas | Herramientas y operación de seguridad | Dominio, dirección IP o huella de un archivo |

Fíjate en que un mismo documento suele mezclar los cuatro niveles. Tu trabajo empieza por separarlos, porque cada uno se valora y se utiliza de forma distinta. Un indicador técnico caduca en días; una descripción táctica puede servir durante meses; una valoración estratégica orienta inversiones durante años.

### Requerimientos de inteligencia prioritarios

Sin una pregunta, la inteligencia de amenazas se convierte en un flujo de alertas que nadie puede leer. Los **requerimientos de inteligencia prioritarios** (PIR, *Priority Intelligence Requirements*) fijan qué amenazas interesan a la organización y para qué decisión. Se redactan como en el Tema 1:

| Requerimiento débil | Requerimiento útil |
|---|---|
| «Queremos saber todo sobre ransomware» | «¿Qué grupos de ransomware han atacado a distribuidoras sanitarias europeas desde 2025 y qué técnicas de acceso inicial utilizaron, para revisar nuestras defensas en el primer trimestre de 2027?» |
| «Avisadnos de cualquier indicador» | «¿Qué indicadores relacionados con campañas de fraude en pagos dirigidas al sector aparecen en las fuentes compartidas, para decidir bloqueos en las 24 horas siguientes a su publicación?» |

El requerimiento decide qué fuentes se contratan, qué indicadores se incorporan y qué se descarta. También permite medir si el programa funciona: una fuente que nunca responde a un requerimiento ocupa tiempo sin aportar valor.

### Del dato a la acción

![De la amenaza a la acción](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/06-de-la-amenaza-a-la-accion.puml)

El último paso es el que más se olvida. Si un bloqueo provocó falsos positivos o una detección nunca saltó, esa información debe volver al requerimiento y a la valoración de la fuente.

## Indicadores de compromiso

### Qué es un IOC y qué necesita para ser útil

Un **indicador de compromiso** (IOC, *Indicator of Compromise*) es un dato observable que puede revelar actividad maliciosa: un dominio, una dirección IP, una URL, la huella de un archivo, una dirección de correo, una clave del registro o un patrón de tráfico. Por sí solo es un valor; se convierte en inteligencia cuando lleva contexto.

| Campo de contexto | Por qué es necesario |
|---|---|
| Tipo y valor | Permite buscar el indicador en la herramienta adecuada |
| Función en el ataque | No es lo mismo un servidor de control que una página de descarga o un remitente |
| Primera y última observación | Indica si sigue en uso o describe una campaña antigua |
| Fuente y fecha de publicación | Permite valorar la fiabilidad y reconstruir el origen |
| Campaña o actividad relacionada | Evita mezclar indicadores de operaciones distintas |
| Confianza de la fuente | Distingue un indicador confirmado de uno sospechoso |
| Restricciones de difusión | Indica con quién puede compartirse, por ejemplo mediante TLP |

Conviene quedarse con una idea clave: un indicador sin contexto es peligroso. La dirección de una red de distribución de contenidos puede aparecer en un informe porque sirvió un archivo malicioso, pero bloquearla puede dejar sin servicio a cientos de webs legítimas. Una huella de una herramienta de administración remota puede figurar en un informe porque un atacante la utilizó, y estar instalada legalmente en la mitad de los equipos de la empresa.

### Tipos de indicadores y la pirámide del dolor

En 2013, David Bianco propuso la **pirámide del dolor** (*Pyramid of Pain*), que ordena los indicadores según lo que le cuesta al atacante cambiarlos cuando los defensores los detectan. Cuanto más arriba, más útil es la detección y más difícil resulta construirla.

![Pirámide del dolor de David Bianco](../../imagenes/06-piramide-del-dolor.jpg)

Fuente: [imagen publicada por AttackIQ](https://www.attackiq.com/wp-content/uploads/2019/06/blog-pyramid-pain-01.jpg) a partir del modelo de David Bianco. Los adjetivos de la derecha, de *Trivial* a *Tough!*, indican lo que le cuesta al atacante sustituir cada tipo de indicador cuando lo detectas. La tabla siguiente los traduce con ejemplos.

| Nivel de la pirámide, de abajo arriba | Ejemplo | Coste para el atacante si se detecta |
|---|---|---|
| Huellas de archivos | SHA-256 de un adjunto | Trivial: basta con modificar un byte del archivo |
| Direcciones IP | Servidor de control | Bajo: alquila otra dirección |
| Dominios | Dominio de *phishing* | Bajo o moderado: registra otro y espera a que gane reputación |
| Artefactos de red o de equipo | Ruta y agente de usuario de las peticiones, nombre de una tarea programada | Moderado: debe modificar su herramienta o su configuración |
| Herramientas | Un cargador concreto de malware | Alto: necesita desarrollar o comprar otra |
| TTP | Robar cookies del navegador para reutilizar sesiones | Muy alto: debe cambiar su forma de operar |

Ojo: la pirámide no dice que los niveles bajos no sirvan. Una huella permite buscar con exactitud si un archivo concreto llegó a algún equipo, y una dirección permite revisar conexiones pasadas. Lo que dice es que **detectar comportamientos protege durante más tiempo que bloquear valores**.

### Indicadores de comportamiento

Algunos textos distinguen los IOC de los **indicadores de ataque** o de comportamiento: secuencias de acciones que delatan una técnica con independencia de los valores concretos. «Un documento de Office lanza PowerShell», «un acceso directo descargado ejecuta un intérprete con parámetros codificados» o «se crea una regla de reenvío a un dominio externo minutos después de un inicio de sesión desde una red nueva» son indicadores de comportamiento. Sirven para escribir detecciones que siguen funcionando cuando el atacante cambia de dominio.

### Vigencia y ciclo de vida

Los indicadores caducan. Un dominio de *phishing* puede utilizarse unas horas; una dirección de alojamiento puede reasignarse a otro cliente al mes siguiente. Por eso cada indicador incorporado a una herramienta de bloqueo necesita una **fecha de revisión o caducidad**.

| Acción | Cuándo conviene | Riesgo que hay que controlar |
|---|---|---|
| Bloquear | Indicador específico de la campaña, reciente y sin uso legítimo conocido | Daño colateral si el valor es compartido o se reasigna |
| Vigilar y alertar | Indicador con dudas sobre su exclusividad o con uso legítimo posible | Volumen de alertas que nadie revisa |
| Buscar en registros pasados | Cualquier indicador relevante, aunque haya caducado para bloqueo | Confundir «no encontrado» con «no ocurrió» si los registros no cubren el periodo |
| Conservar como contexto | Indicadores antiguos o de otras campañas | Reutilizarlos como si estuvieran vigentes |
| Descartar | Valores sin relación con la pregunta o claramente erróneos | Perder un dato útil si no se documenta el motivo |

### Neutralizar indicadores al escribir

Al copiar indicadores en un informe, un correo o una hoja de cálculo, se **neutralizan** para que no se conviertan en enlaces activos: `hxxps://ejemplo[.]example/ruta` en lugar de la URL real, `203.0.113[.]61` en lugar de la dirección. Así nadie los abre por accidente y los filtros de correo no bloquean el documento. Las herramientas que los consumen, como un SIEM, reciben los valores normalizados, nunca a través de un documento de lectura.

**Práctica 1:** [Marea · Indicadores y niveles de inteligencia](casos/operacion-marea/01-indicadores-y-niveles.md). Al terminar, regresa a [Fuentes de Threat Intelligence y su evaluación](#fuentes-de-threat-intelligence-y-su-evaluación).

## Fuentes de Threat Intelligence y su evaluación

### Tipos de fuentes

| Tipo | Ejemplos | Qué aporta | Precaución principal |
|---|---|---|---|
| Internas | Registros del EDR, del correo, del proxy, del proveedor de identidad; incidentes anteriores | Lo que realmente ha ocurrido en la organización | Cobertura incompleta y registros con retención limitada |
| Comunitarias y sectoriales | CSIRT sectoriales, ISAC, grupos de intercambio con MISP | Contexto cercano y avisos tempranos | Las aportaciones de miembros pueden no estar revisadas |
| Públicas y gubernamentales | [INCIBE-CERT](https://www.incibe.es/incibe-cert/alerta-temprana/avisos), CCN-CERT, CISA, ENISA | Avisos contrastados, recomendaciones y panorama | Pueden publicarse con retraso o con detalle técnico limitado |
| Abiertas especializadas | URLhaus, ThreatFox y MalwareBazaar de abuse.ch, AlienVault OTX | Indicadores recientes en volumen | Ruido, duplicados y falta de contexto en cada entrada |
| Comerciales | Informes y plataformas de proveedores de inteligencia | Telemetría amplia y análisis de actores | Licencia, coste y método de agrupación no siempre publicado |
| Bases de conocimiento | MITRE ATT&CK, catálogo KEV de CISA, programa CVE | Vocabulario común y referencias estables | No son evidencia de lo que ocurre en un caso concreto |

La evaluación de fuentes del [Tema 3](../03-osint-personas-y-organizaciones/README.md#fiabilidad-de-la-fuente-y-credibilidad-de-la-información) se aplica igual: se valoran por separado la **fiabilidad de la fuente** y la **credibilidad de cada afirmación**, y se comprueba la **independencia**. Un blog que resume un boletín y un feed que incorpora los indicadores de ese mismo boletín no son tres confirmaciones: son tres copias de un origen.

### Formatos y plataformas de intercambio

Para que las máquinas puedan intercambiar inteligencia se utilizan formatos estructurados. **STIX 2.1** (*Structured Threat Information Expression*), mantenido por OASIS, describe objetos como indicadores, campañas, actores, técnicas o relaciones entre ellos. **TAXII** define cómo transportar esos objetos entre servidores y clientes. Plataformas como **MISP** u **OpenCTI** almacenan, relacionan y comparten esa información dentro de una comunidad.

La propia base de ATT&CK se publica en STIX 2.1, lo que permite que herramientas como Navigator la carguen. El formato garantiza que los datos se entienden; no garantiza que sean correctos.

### Calidad de un indicador

Antes de proponer que se bloquee o se vigile un indicador, hazte estas cinco preguntas:

1. **¿Quién lo observó y cómo?** Telemetría propia de la fuente, análisis de una muestra o copia de otro aviso.
2. **¿Cuándo se vio por primera y última vez?** Un indicador sin fechas no puede valorarse.
3. **¿Es exclusivo del atacante?** Redes de distribución de contenidos, servicios de alojamiento de archivos, acortadores y herramientas legítimas producen falsos positivos.
4. **¿Aparece en la organización?** Una coincidencia en los registros convierte la lectura en un posible incidente; su ausencia solo vale si los registros cubren el periodo.
5. **¿Qué permite hacer la etiqueta de difusión?** El [Tema 2](../02-marco-legal-etica-y-opsec/README.md#compartir-lo-que-se-sabe) explica TLP: una etiqueta AMBER impide reenviar el documento fuera de la organización aunque las conclusiones puedan resumirse.

### Consultar sin exponerse

Buscar un indicador en un servicio externo también comunica información. Subir un archivo a un servicio de análisis lo comparte con su comunidad de usuarios, y consultar repetidamente un dominio desde la red corporativa puede alertar a quien lo controla si recibe esas peticiones. Las reglas del Tema 2 siguen vigentes: se consultan datos ya recogidos por terceros, no se visita la infraestructura del atacante y no se suben documentos internos a plataformas públicas.

**Práctica 2:** [Marea · Fuentes, vigencia y acción](casos/operacion-marea/02-fuentes-y-vigencia.md). Al terminar, regresa a [Tácticas, técnicas y procedimientos](#tácticas-técnicas-y-procedimientos).

## Tácticas, técnicas y procedimientos

### Tres niveles de descripción

Las **TTP** describen el comportamiento de un atacante en tres niveles de detalle:

| Nivel | Qué describe | Ejemplo |
|---|---|---|
| Táctica | El objetivo inmediato: el **para qué** | Obtener credenciales |
| Técnica | La forma general de conseguirlo: el **cómo** | Robar cookies de sesión del navegador |
| Procedimiento | La implementación concreta observada | La carga lee la base de datos de cookies de un navegador concreto y la envía por HTTPS a su servidor |

Piensa en los procedimientos como lo que ves en los registros. Las técnicas permiten compararlos con otras campañas y buscar defensas conocidas. Las tácticas ayudan a entender en qué punto de la intrusión está el atacante.

### Modelos para ordenar un ataque

Existen varios modelos que ayudan a ordenar lo observado. No compiten entre sí; responden a preguntas diferentes.

| Modelo | Qué ordena | Utilidad | Límite |
|---|---|---|---|
| [Cyber Kill Chain](https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html) de Lockheed Martin (2011) | Siete fases secuenciales: reconocimiento, preparación del arma, entrega, explotación, instalación, mando y control, y acciones sobre los objetivos | Explicar que cortar una fase temprana detiene el ataque | Lineal; describe peor intrusiones que avanzan con cuentas válidas sin malware |
| [Modelo de diamante](https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf) (Caltagirone, Pendergast y Betz, 2013) | Cada evento une adversario, capacidad, infraestructura y víctima | Pivotar: de una infraestructura a otras víctimas, de una capacidad a otros adversarios | No describe por sí solo la secuencia temporal |
| MITRE ATT&CK | Tácticas y técnicas observadas en ataques reales | Lenguaje común para detección, mitigación y comparación | No es una secuencia obligatoria ni mide gravedad |

En Operación Marea, el modelo de diamante ayuda a ver que el dominio del remitente (infraestructura), la carga que roba cookies (capacidad) y la distribuidora (víctima) forman un evento, y que el actor es el vértice con menos evidencia. ATT&CK ayuda a describir qué hizo en cada paso.

## El marco MITRE ATT&CK

### Qué es

**MITRE ATT&CK** (*Adversarial Tactics, Techniques, and Common Knowledge*) es una base de conocimiento pública y gratuita de comportamientos de atacantes, construida a partir de incidentes e informes reales. MITRE la creó en 2013, la hizo pública en 2015 y publica dos versiones al año, normalmente en abril y octubre. Al terminar de revisar este tema, el **30 de noviembre de 2026**, la versión vigente era la **v20.1**; la versión que se utilice debe anotarse siempre, porque los nombres, las técnicas y hasta las tácticas cambian.

Hay tres matrices: **Enterprise** (sistemas Windows, macOS, Linux, nube, redes, contenedores y servicios de identidad), **Mobile** (Android e iOS) e **ICS** (sistemas de control industrial). Este tema utiliza Enterprise.

### Tácticas de Enterprise

La matriz Enterprise tiene **15 tácticas**. En la v19, de abril de 2026, la antigua táctica *Defense Evasion* se dividió en **Stealth** y **Defense Impairment**. Muchos manuales, cursos y herramientas anteriores siguen mostrando 14 tácticas: no es un error de esos textos, sino una versión distinta.

| ID | Táctica | El atacante intenta… |
|---|---|---|
| TA0043 | Reconnaissance | Reunir información para planificar la operación |
| TA0042 | Resource Development | Conseguir recursos: dominios, cuentas, herramientas |
| TA0001 | Initial Access | Entrar en la red o en el servicio |
| TA0002 | Execution | Ejecutar código o instrucciones |
| TA0003 | Persistence | Mantener el acceso |
| TA0004 | Privilege Escalation | Obtener permisos superiores |
| TA0005 | Stealth | Ocultar sus acciones y parecer actividad normal |
| TA0112 | Defense Impairment | Romper o desactivar los mecanismos de seguridad |
| TA0006 | Credential Access | Robar credenciales |
| TA0007 | Discovery | Conocer el entorno |
| TA0008 | Lateral Movement | Moverse por el entorno |
| TA0009 | Collection | Reunir los datos que le interesan |
| TA0011 | Command and Control | Comunicarse con los sistemas comprometidos |
| TA0010 | Exfiltration | Sacar datos |
| TA0040 | Impact | Manipular, interrumpir o destruir sistemas y datos, o lograr un beneficio |

La tabla sigue el orden de la matriz, no una secuencia obligatoria. Un atacante con una contraseña válida puede pasar de *Initial Access* a *Collection* sin ejecutar código.

### Técnicas, subtécnicas y otros objetos

Cada táctica agrupa **técnicas** con identificador `T####`, y muchas técnicas tienen **subtécnicas** más concretas `T####.###`. Por ejemplo, [T1566 · Phishing](https://attack.mitre.org/techniques/T1566/) incluye [T1566.001 · Spearphishing Attachment](https://attack.mitre.org/techniques/T1566/001/) y [T1566.002 · Spearphishing Link](https://attack.mitre.org/techniques/T1566/002/). Una misma técnica puede pertenecer a varias tácticas: [T1078.004 · Cloud Accounts](https://attack.mitre.org/techniques/T1078/004/) aparece en *Initial Access*, *Persistence*, *Privilege Escalation* y *Stealth*, porque una cuenta válida sirve para todo eso.

| Objeto | Identificador | Qué contiene |
|---|---|---|
| Técnica y subtécnica | `T1539`, `T1566.002` | Descripción, plataformas, **procedimientos de ejemplo**, mitigaciones y estrategias de detección |
| Mitigación | `M####` | Medidas que reducen la posibilidad o el efecto de la técnica |
| Estrategia de detección y analítica | `DET####`, `AN####` | Desde la v18, de octubre de 2025, sustituyen al antiguo apartado de detección y a las fuentes de datos. Indican qué observar y en qué registros |
| Grupo | `G####` | Conjunto de actividad que la comunidad agrupa bajo un nombre, con sus nombres asociados |
| Software | `S####` | Herramientas y malware utilizados en ataques |
| Campaña | `C####` | Actividad delimitada en el tiempo con objetivos comunes |

Los **procedimientos de ejemplo** de cada técnica citan el informe del que procede cada uso. Son la parte más útil para un analista: muestran cómo se ha visto la técnica en la práctica y permiten comprobar si lo observado se parece.

### Para qué se utiliza

| Uso | Ejemplo |
|---|---|
| Describir un incidente con un lenguaje común | El informe dice T1114.003 y cualquier equipo entiende «regla de reenvío de correo» |
| Comparar lo observado con lo publicado | ¿Qué técnicas del boletín aparecen en nuestros registros? |
| Priorizar detecciones y mitigaciones | ¿Qué técnicas usan los grupos que atacan a nuestro sector y cuáles detectamos? |
| Diseñar ejercicios de simulación autorizados | Un equipo rojo reproduce técnicas concretas para probar las defensas |
| Evaluar herramientas | ¿Qué técnicas cubre de verdad un producto de seguridad? |

ATT&CK no mide gravedad ni probabilidad, no es una lista de vulnerabilidades y no está completo: solo contiene lo que se ha observado y publicado. Una técnica que no figura en la matriz puede existir igualmente.

## Mapear comportamientos a ATT&CK

### El procedimiento

**Mapear** consiste en relacionar un comportamiento observado con la táctica y la técnica que lo describen. CISA publicó en 2021 una guía de buenas prácticas, revisada en enero de 2023, que propone un recorrido que puede resumirse así:

![Mapear un comportamiento a ATT&CK](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/06-mapeo-attck.puml)

La regla más importante: se mapea el **comportamiento**, no el indicador. Una dirección IP no es una técnica; «la carga se comunica con su servidor mediante HTTPS» sí lo es: [T1071.001 · Web Protocols](https://attack.mitre.org/techniques/T1071/001/).

### Observado, reportado e inferido

Cada técnica de un análisis debe indicar de dónde sale:

| Grado | Significado | Ejemplo en Marea |
|---|---|---|
| Observado | Hay evidencia propia en los registros | El EDR registra PowerShell lanzado por un acceso directo |
| Reportado | Lo afirma una fuente externa sobre otras víctimas | El boletín describe solicitudes MFA repetidas en otra entidad |
| Inferido | Se deduce razonablemente, pero no se ha visto | El dominio se registró días antes de los envíos: hubo preparación de infraestructura |

Si mezclas los tres grados en una sola capa o tabla, un aviso sobre otras empresas acaba pareciendo una intrusión propia. Es uno de los errores más habituales.

### Errores frecuentes

| Error | Ejemplo | Cómo evitarlo |
|---|---|---|
| Mapear por palabras clave | Asignar T1059.001 a cualquier informe que mencione PowerShell, aunque solo se cite como herramienta del administrador | Comprobar que el comportamiento malicioso ocurrió |
| Confundir robar con utilizar | Asignar [T1539 · Steal Web Session Cookie](https://attack.mitre.org/techniques/T1539/) al uso de la cookie robada, que es [T1550.004 · Web Session Cookie](https://attack.mitre.org/techniques/T1550/004/) | Separar cada acción y su objetivo |
| Rellenar la cadena | Añadir *Discovery* o *Lateral Movement* porque «siempre ocurren» | Mapear solo lo que tiene evidencia |
| Elegir la técnica general cuando hay subtécnica | T1566 en lugar de T1566.002 cuando se sabe que era un enlace | Bajar al nivel más concreto que sostenga la evidencia |
| Elegir la subtécnica sin evidencia | T1566.001 cuando no se sabe si era adjunto o enlace | Quedarse en la técnica si falta detalle |
| Olvidar la versión | Citar una táctica que ya no existe | Anotar la versión de ATT&CK consultada |
| Mapear la atribución | Copiar las técnicas de la ficha de un grupo porque «es ese grupo» | Las técnicas se deducen de la evidencia, no del nombre |

La elección de táctica depende del objetivo en ese momento. Una regla de buzón que oculta respuestas es [T1564.008 · Email Hiding Rules](https://attack.mitre.org/techniques/T1564/008/), en *Stealth*; una regla que reenvía mensajes fuera es [T1114.003 · Email Forwarding Rule](https://attack.mitre.org/techniques/T1114/003/), en *Collection*. En Marea, una sola regla hace las dos cosas: son dos comportamientos y se mapean por separado.

**Práctica 3:** [Marea · Del registro a la técnica](casos/operacion-marea/03-mapeo-attck.md). Al terminar, regresa a [ATT&CK Navigator: capas y comparación](#attck-navigator-capas-y-comparación).

## ATT&CK Navigator: capas y comparación

### Qué es una capa

[ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/) es una aplicación web de MITRE que muestra la matriz y permite anotarla. Cada conjunto de anotaciones es una **capa**: técnicas seleccionadas con una puntuación, un color, un comentario y metadatos. La capa se guarda como un archivo JSON que puede compartirse y volver a abrirse.

Algunos usos habituales:

| Capa | Pregunta que responde |
|---|---|
| Técnicas de un informe o de un grupo | ¿Qué se ha publicado sobre esta amenaza? |
| Técnicas observadas en un incidente propio | ¿Qué hizo el atacante en nuestra red? |
| Técnicas que detectan nuestras herramientas | ¿Qué podemos ver? |
| Técnicas con mitigación aplicada | ¿Qué hemos reducido? |

### Comparar capas

Navigator permite combinar capas con una expresión sencilla sobre sus puntuaciones. Si la capa *a* contiene las técnicas de un boletín y la capa *b* las detecciones propias, una nueva capa con la expresión `a - b` muestra las técnicas publicadas que no se detectan. Es una forma rápida de visualizar **brechas de detección**.

Ahora bien, esa visualización solo es tan buena como sus capas. Una técnica pintada en la capa de detecciones no significa que se detecte cualquier procedimiento de esa técnica: puede detectarse PowerShell lanzado por Office y no el lanzado por un acceso directo. Las puntuaciones son una convención del equipo que las asigna; hay que explicarlas en la descripción de la capa y no sumarlas como si midieran riesgo.

### Precauciones de uso

La versión pública de Navigator se ejecuta en el navegador, pero no conviene cargar en ella capas con información sensible de una organización real. Para trabajo profesional se instala una copia propia desde su [repositorio oficial](https://github.com/mitre-attack/attack-navigator). En el caso se trabaja con datos ficticios, por lo que puede utilizarse la versión pública.

**Práctica 4:** [Marea · Capas, comparación y brechas](casos/operacion-marea/04-capas-y-brechas.md). Al terminar, regresa a [Perfilado de actores y atribución](#perfilado-de-actores-y-atribución).

## Perfilado de actores y atribución

### La ficha de un actor

**Perfilar un actor** consiste en describir un grupo de actividad a partir de lo comprobado: qué busca, a quién ataca, cómo actúa y con qué infraestructura. No se trata de identificar a personas.

| Campo | Contenido | Pregunta de control |
|---|---|---|
| Nombre de trabajo | Nombre con el que se agrupa la actividad | ¿Quién lo asignó y con qué criterio? |
| Nombres asociados | Nombres de otros proveedores para actividad parecida | ¿Describen exactamente lo mismo? |
| Motivación | Financiera, espionaje, activismo, sabotaje | ¿Se deduce de lo que hace o de lo que se dice de él? |
| Víctimas y sectores | Organizaciones y regiones afectadas | ¿Son todas las víctimas o solo las conocidas? |
| TTP | Técnicas observadas con su fuente | ¿Observadas, reportadas o inferidas? |
| Herramientas | Software propio o de terceros | ¿Es exclusivo o está disponible para cualquiera? |
| Infraestructura | Patrones de registro, alojamiento, comunicación | ¿Sigue vigente? |
| Periodo | Primera y última actividad conocida | ¿Según qué fuente? |

### Los nombres de los grupos

Cada proveedor de inteligencia agrupa la actividad que ve con su propia telemetría y le pone su propio nombre. ATT&CK recoge esas equivalencias como **nombres asociados**: la ficha [G1015 · Scattered Spider](https://attack.mitre.org/groups/G1015/) incluye Roasted 0ktapus, Octo Tempest, Storm-0875 y UNC3944. Que dos nombres figuren juntos indica que hay solapamiento, no que cada proveedor haya delimitado exactamente el mismo conjunto de operaciones. Por eso un informe debe citar el nombre que utiliza su fuente y explicar la equivalencia, en lugar de mezclar datos de varios proveedores como si fueran uno.

### Qué es atribuir y qué evidencias se usan

**Atribuir** es asignar una actividad a un actor. Puede hacerse a varios niveles: a un grupo de actividad conocido, a una organización o a un Estado que la patrocina. Cada nivel exige más evidencia que el anterior.

| Tipo de evidencia | Peso | Problema |
|---|---|---|
| Solapamiento de infraestructura | Medio | La infraestructura se alquila, se comparte y se reutiliza |
| Herramientas o código en común | Medio | El código se vende, se filtra y se copia |
| TTP parecidas | Bajo o medio | Muchas técnicas son comunes a cientos de grupos |
| Idioma, zona horaria, cadenas de texto | Bajo | Fáciles de imitar para despistar |
| Víctimas y motivación coherentes | Contexto | No prueban por sí solas la autoría |
| Información de fuentes cerradas o de cuerpos de seguridad | Alto, si se puede valorar | Rara vez se publica completa |

Las **falsas banderas** son pistas plantadas para que el análisis señale a otro actor. El [Tema 7](../07-analisis-y-elaboracion-de-informes/README.md) estudia este problema con un caso real y técnicas para comparar hipótesis.

### ¿Hace falta atribuir?

Para la mayoría de decisiones defensivas, no. Y es una pregunta que conviene hacerse antes de dedicar horas a buscar un nombre. Bloquear un dominio, revocar una sesión o crear una detección para reglas de reenvío no cambia si el actor se llama de una forma o de otra. La atribución importa cuando la decisión depende de la intención o de la capacidad del actor: anticipar si volverá, valorar si busca dinero o información, decidir si se denuncia o si se informa a una autoridad. En los demás casos, basta con describir la actividad, citar las atribuciones de terceros como afirmaciones atribuidas y expresar su confianza.

Una formulación prudente sería: «La actividad observada en Garza es compatible con la campaña que el CSIRT sectorial denomina Lodo. El proveedor Z la relaciona, con confianza baja, con el grupo que denomina Ostra Parda; no se dispone de la telemetría que sostiene esa relación».

## Casos de referencia

Dos documentos públicos resumen las ideas de este tema:

- **APT1 y la pirámide del dolor (2013).** El 18 de febrero de 2013 Mandiant publicó un informe que perfilaba un grupo de espionaje, defendía su relación con una unidad militar y añadía miles de indicadores. El 1 de marzo, David Bianco publicó la pirámide del dolor tras comprobar que casi nadie estaba utilizando esos indicadores de forma eficaz. Juntos muestran la diferencia entre atribución, inteligencia técnica y detección de comportamientos.
- **Scattered Spider, aviso AA23-320A de CISA y el FBI (16 de noviembre de 2023, revisado el 29 de julio de 2025).** Describe un grupo que combina ingeniería social contra servicios de soporte, generación de solicitudes MFA y herramientas legítimas de acceso remoto, con cada comportamiento mapeado a ATT&CK. Es un buen modelo de cómo comunicar TTP y de por qué un indicador como la huella de una herramienta legítima no basta.

El [contraste documental de casos reales](casos/casos-reales.md) propone preguntas sobre estas lecturas.

**Práctica 5:** [Marea · Actor, atribución y nota final](casos/operacion-marea/05-actor-y-nota-final.md). Al terminar, regresa a [Una vista completa](#una-vista-completa).

## Una vista completa

| Resultado del trabajo | Contenido mínimo |
|---|---|
| Tabla de indicadores | Tipo, valor neutralizado, contexto, fechas, fuente, acción y caducidad |
| Tabla de comportamientos | Evento, táctica, técnica, evidencia, grado y versión de ATT&CK |
| Capas de Navigator | Observado, reportado y, si se dispone, detectado; con descripción de la puntuación |
| Ficha de actividad | Nombre de trabajo, atribuciones de terceros, TTP, infraestructura y confianza |
| Nota | Decisión, hallazgos, prioridades, limitaciones y etiqueta de difusión |

Antes de cerrar, comprueba:

- ¿Has separado indicadores, comportamientos y atribución?
- ¿Cada indicador tiene contexto, fechas y una acción con caducidad?
- ¿Has descartado los valores compartidos o legítimos antes de proponer un bloqueo?
- ¿Cada técnica tiene evidencia, grado, identificador y versión?
- ¿Las atribuciones están citadas como afirmaciones de su emisor y con su confianza?
- ¿Las prioridades terminan en una medida que un equipo puede aplicar y comprobar?

En la [plantilla del informe](../../plantillas/plantilla-informe-inteligencia.md), este trabajo corresponde al apartado **8. Amenazas, indicadores y comportamientos**. Si en un caso no hay evidencia suficiente para identificar técnicas, se explica la limitación en lugar de añadir códigos para completar la tabla.

## Continuación

Vocabulario en [Definiciones](definiciones.md), apoyo técnico en [Herramientas](herramientas.md) y enlaces de consulta en [Recursos](recursos.md). El [registro de práctica](casos/operacion-marea/registro-practica.md) reúne el seguimiento completo de Operación Marea.

El siguiente tema, [Análisis y elaboración de informes de inteligencia](../07-analisis-y-elaboracion-de-informes/README.md), trabaja cómo comparar hipótesis, controlar sesgos, expresar probabilidad y confianza y redactar el resultado para públicos técnicos y ejecutivos.

[Volver al índice de este tema](#organización-del-tema) · [Índice de la asignatura](../../README.md)
