# Definiciones · Tema 6

Threat Intelligence y MITRE ATT&CK. Estas definiciones explican el vocabulario utilizado en este tema. Se conservan los términos profesionales junto a su significado en palabras comunes.

[Volver al tema](README.md) · [Índice de la asignatura](../../README.md)

## Términos

- [Threat Intelligence, IOC y TTP](#threat-intelligence-ioc-y-ttp)
- [Niveles de inteligencia](#niveles-de-inteligencia)
- [Requerimiento de inteligencia prioritario o PIR](#requerimiento-de-inteligencia-prioritario-o-pir)
- [Contexto de un indicador](#contexto-de-un-indicador)
- [Indicador de comportamiento](#indicador-de-comportamiento)
- [Pirámide del dolor](#pirámide-del-dolor)
- [Huella o hash de un archivo](#huella-o-hash-de-un-archivo)
- [Neutralización de indicadores](#neutralización-de-indicadores)
- [Vigencia y caducidad de un indicador](#vigencia-y-caducidad-de-un-indicador)
- [Falso positivo e infraestructura compartida](#falso-positivo-e-infraestructura-compartida)
- [Búsqueda retrospectiva](#búsqueda-retrospectiva)
- [Feed de indicadores](#feed-de-indicadores)
- [SOC, EDR y SIEM](#soc-edr-y-siem)
- [STIX y TAXII](#stix-y-taxii)
- [MISP y OpenCTI](#misp-y-opencti)
- [TLP](#tlp)
- [Cyber Kill Chain](#cyber-kill-chain)
- [Modelo de diamante](#modelo-de-diamante)
- [MITRE ATT&CK](#mitre-attck)
- [Matriz, táctica, técnica y subtécnica](#matriz-táctica-técnica-y-subtécnica)
- [Procedimiento de ejemplo](#procedimiento-de-ejemplo)
- [Mitigación y estrategia de detección](#mitigación-y-estrategia-de-detección)
- [Grupo, software y campaña](#grupo-software-y-campaña)
- [Mapeo](#mapeo)
- [Observado, reportado e inferido](#observado-reportado-e-inferido)
- [ATT&CK Navigator y capa](#attck-navigator-y-capa)
- [Brecha de detección](#brecha-de-detección)
- [Perfilado de actores](#perfilado-de-actores)
- [Nombre asociado](#nombre-asociado)
- [Atribución](#atribución)
- [Falsa bandera](#falsa-bandera)
- [Evidencia](#evidencia)
- [Hipótesis](#hipótesis)
- [Confianza y probabilidad](#confianza-y-probabilidad)
- [Fiabilidad de una fuente](#fiabilidad-de-una-fuente)
- [Confirmación independiente o corroboración](#confirmación-independiente-o-corroboración)
- [Limitación](#limitación)

### Threat Intelligence, IOC y TTP

**Threat Intelligence** es inteligencia sobre amenazas. Un **IOC**, o indicador de compromiso, es un dato que puede ayudar a detectar o investigar una actividad sospechosa y necesita contexto. Las **TTP** son las tácticas, técnicas y procedimientos: qué pretende quien ataca y cómo actúa.

### Niveles de inteligencia

La inteligencia **estratégica** ayuda a decidir prioridades a medio y largo plazo. La **operacional** estudia campañas y su evolución. La **táctica** describe formas de actuar. La **técnica** utiliza datos concretos, como dominios o direcciones, para apoyar la revisión y la defensa.

### Requerimiento de inteligencia prioritario o PIR

Siglas de *Priority Intelligence Requirement*. Pregunta sobre amenazas que la organización considera prioritaria, ligada a una decisión y a un plazo. Orienta qué fuentes se consultan y qué información se descarta.

### Contexto de un indicador

Información que acompaña al valor: función en el ataque, primera y última observación, fuente, campaña relacionada, confianza y condiciones de difusión. Sin contexto, un indicador no permite decidir si se bloquea, se vigila o se descarta.

### Indicador de comportamiento

Secuencia de acciones que delata una técnica con independencia de los valores concretos, como un acceso directo que lanza un intérprete con parámetros codificados. Algunos textos lo llaman indicador de ataque. Permite detecciones más duraderas que un dominio o una huella.

### Pirámide del dolor

Modelo propuesto por David Bianco en 2013 que ordena los indicadores según el esfuerzo que supone al atacante sustituirlos: huellas, direcciones IP, dominios, artefactos de red o de equipo, herramientas y TTP. Cuanto más arriba, más duradera es la detección.

### Huella o hash de un archivo

Valor calculado sobre el contenido de un archivo, por ejemplo con SHA-256. Identifica exactamente ese contenido: cualquier cambio produce otra huella. Por eso es útil para buscar un archivo concreto y poco útil para detectar variantes.

### Neutralización de indicadores

Forma de escribir indicadores para que no se conviertan en enlaces activos, por ejemplo `hxxps://dominio[.]example` o `203.0.113[.]61`. En inglés se llama *defang*. Se utiliza en informes, correos y hojas de cálculo; las herramientas de detección reciben el valor normalizado.

### Vigencia y caducidad de un indicador

La **vigencia** es el periodo en el que un indicador sigue describiendo actividad del atacante. La **caducidad** es la fecha en la que se revisa o se retira de un bloqueo. Un indicador caducado puede seguir sirviendo para buscar en registros pasados o como contexto.

### Falso positivo e infraestructura compartida

Un **falso positivo** es una alerta que señala como maliciosa una actividad legítima. La **infraestructura compartida**, como una red de distribución de contenidos o un servicio de alojamiento de archivos, es una causa habitual: el valor aparece en un informe, pero lo usan también miles de servicios legítimos.

### Búsqueda retrospectiva

Revisión de registros pasados para comprobar si un indicador o un comportamiento apareció antes de conocerse. Su resultado solo es válido para el periodo y los sistemas que cubren los registros conservados.

### Feed de indicadores

Fuente que publica indicadores de forma continua y en formato procesable. Aporta volumen y rapidez; cada entrada necesita contexto y revisión antes de convertirse en una acción.

### SOC, EDR y SIEM

El **SOC** (*Security Operations Center*) es el equipo que vigila y responde a eventos de seguridad. Un **EDR** (*Endpoint Detection and Response*) registra y analiza la actividad de los equipos. Un **SIEM** (*Security Information and Event Management*) reúne y correlaciona registros de distintas fuentes.

### STIX y TAXII

**STIX** (*Structured Threat Information Expression*) es un formato de OASIS para describir información de amenazas: indicadores, campañas, actores, técnicas y sus relaciones. **TAXII** define cómo intercambiar esos objetos entre sistemas. La versión de referencia de STIX es la 2.1.

### MISP y OpenCTI

Plataformas de código abierto para almacenar, relacionar y compartir inteligencia de amenazas dentro de una organización o de una comunidad. Facilitan el intercambio, pero no validan por sí solas la calidad de lo que se comparte.

### TLP

Siglas de *Traffic Light Protocol*. Sistema de etiquetas que indica con quién puede compartirse una información: CLEAR, GREEN, AMBER, AMBER+STRICT y RED. Las etiquetas y sus condiciones se explican en el Tema 2.

### Cyber Kill Chain

Modelo de Lockheed Martin, de 2011, que divide una intrusión en siete fases: reconocimiento, preparación del arma, entrega, explotación, instalación, mando y control, y acciones sobre los objetivos. Ayuda a pensar dónde cortar un ataque; describe peor las intrusiones que no siguen esa secuencia.

### Modelo de diamante

Modelo de Caltagirone, Pendergast y Betz, de 2013, que representa cada evento de una intrusión con cuatro vértices: adversario, capacidad, infraestructura y víctima. Permite pasar de un vértice conocido a otros relacionados.

### MITRE ATT&CK

Base de conocimiento pública de MITRE que organiza comportamientos observados de atacantes mediante tácticas y técnicas. Se publica en versiones numeradas, dos veces al año; debe indicarse siempre la versión consultada.

### Matriz, táctica, técnica y subtécnica

Una **matriz** reúne las tácticas y técnicas de un dominio: Enterprise, Mobile o ICS. Una **táctica** es el objetivo inmediato del atacante, con identificador `TA####`. Una **técnica** es la forma de conseguirlo, `T####`, y una **subtécnica** es una variante más concreta, `T####.###`. Una técnica puede aparecer en varias tácticas.

### Procedimiento de ejemplo

Uso concreto de una técnica documentado en un informe y citado en la página de la técnica. Permite comprobar si lo observado en un caso se parece a lo publicado.

### Mitigación y estrategia de detección

Una **mitigación** (`M####`) es una medida que reduce la posibilidad o el efecto de una técnica. Una **estrategia de detección** (`DET####`) y sus **analíticas** (`AN####`) describen qué observar y en qué registros. Estas dos últimas sustituyeron en la v18 al antiguo apartado de detección.

### Grupo, software y campaña

Un **grupo** (`G####`) es un conjunto de actividad que la comunidad agrupa bajo un nombre. El **software** (`S####`) recoge herramientas y malware. Una **campaña** (`C####`) es actividad delimitada en el tiempo con objetivos comunes.

### Mapeo

Relación de un comportamiento observado con la táctica y la técnica de ATT&CK que lo describen, apoyada en evidencia y en la descripción oficial. Se mapean comportamientos, no valores como dominios o direcciones.

### Observado, reportado e inferido

Grados de una técnica en un análisis. **Observado** significa que hay evidencia propia. **Reportado** significa que lo afirma una fuente externa sobre otras víctimas. **Inferido** significa que se deduce razonablemente sin haberse visto.

### ATT&CK Navigator y capa

**ATT&CK Navigator** es una aplicación web de MITRE para visualizar y anotar la matriz. Una **capa** es un conjunto de anotaciones —técnicas, puntuaciones, colores y comentarios— que se guarda en JSON.

### Brecha de detección

Técnica relevante para la organización que sus herramientas o procedimientos no detectan, o detectan sin que nadie responda. Distinguir si falla la detección o la respuesta orienta la medida correctora.

### Perfilado de actores

Descripción de un grupo o persona que realiza ataques a partir de información comprobada sobre sus objetivos, formas de actuar y actividad conocida. No equivale a identificar personalmente a quien controla una cuenta ni a dar por cierta una atribución.

### Nombre asociado

Nombre con el que otro proveedor se refiere a actividad que se solapa con la de un grupo. Indica coincidencia parcial, no que todos describan exactamente el mismo conjunto de operaciones.

### Atribución

Asignar una actividad, una cuenta o una infraestructura a una persona u organización. Una coincidencia de nombre o de dirección IP no basta para hacerlo.

### Falsa bandera

Pista colocada deliberadamente para que el análisis atribuya una actividad a otro actor, como cadenas en otro idioma o código copiado de otro grupo. Se estudia con más detalle en el Tema 7.

### Evidencia

Material que permite apoyar o comprobar una afirmación. Debe conservar su origen, su fecha y las limitaciones de lo que permite concluir.

### Hipótesis

Explicación posible que se compara con la evidencia. Debe poder revisarse si aparecen datos que la contradicen.

### Confianza y probabilidad

La **confianza** expresa cuánto apoyo tiene una valoración y qué calidad tiene su evidencia. La **probabilidad** expresa lo posible que se considera un hecho o una explicación. Una explicación puede parecer probable y, aun así, tener poca evidencia disponible.

### Fiabilidad de una fuente

Valoración de si una fuente conoce los hechos y suele ofrecer información que merece confianza. Se consideran su acceso al hecho, su historial y sus posibles intereses.

### Confirmación independiente o corroboración

Apoyo que aporta otra fuente que no se limita a copiar la primera. Tres publicaciones que repiten el mismo anuncio siguen dependiendo de un único origen.

### Limitación

Condición que reduce lo que puede afirmarse: faltan datos, una fuente no está disponible o la observación es antigua. Algunas lecturas utilizan «laguna de información» para referirse a información que falta; en este repositorio se prefiere «limitación» o «información pendiente».

[Volver al tema](README.md) · [Volver al índice de términos](#términos)
