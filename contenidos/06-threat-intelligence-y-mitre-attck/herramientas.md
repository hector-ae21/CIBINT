# Herramientas · Threat Intelligence y MITRE ATT&CK

[Volver al tema](README.md) · [Definiciones](definiciones.md) · [Referencias](recursos.md)

Las herramientas de este tema sirven para tres cosas: **consultar** lo que otros ya han observado, **organizar** indicadores y comportamientos, y **describir** lo ocurrido con el vocabulario de ATT&CK. Antes de abrir cualquiera de ellas, pregúntate qué necesitas saber y qué información vas a entregar al servicio al consultarlo. Para Operación Marea bastan la web de ATT&CK, Navigator y, si quieres comprobar las huellas, CyberChef.

## Selección según la pregunta

| Pregunta | Herramienta adecuada | Qué debes tener en cuenta |
|---|---|---|
| ¿Qué técnica describe este comportamiento? | Web de [MITRE ATT&CK](https://attack.mitre.org/) | Lee la descripción y los procedimientos de ejemplo; anota la versión |
| ¿Qué técnicas aparecen en un informe y cuáles he observado? | [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/) | Las puntuaciones las decides tú: explícalas en la capa |
| ¿Cómo neutralizo o compruebo un indicador sin abrirlo? | [CyberChef](https://gchq.github.io/CyberChef/) | Funciona en tu navegador; no envía los datos a un servidor |
| ¿Qué saben otros miembros de mi comunidad sobre este indicador? | MISP u OpenCTI de la organización | Respeta la etiqueta TLP de cada evento |
| ¿Este dominio o esta URL figura en un feed abierto? | URLhaus, ThreatFox, AlienVault OTX | Una entrada es una afirmación con fecha, no una prueba |
| ¿Qué dice un informe existente sobre una huella o un dominio? | Búsqueda en VirusTotal | Buscar no es lo mismo que subir un archivo |
| ¿Qué vulnerabilidades se están explotando realmente? | [Catálogo KEV de CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Indica explotación conocida, no que tu sistema esté afectado |
| ¿Qué es esta familia de malware y quién la ha documentado? | [Malpedia](https://malpedia.caad.fkie.fraunhofer.de/) | Recopila referencias; no sustituye a leerlas |

## MITRE ATT&CK: leer una técnica

### Cómo está organizada la web

La portada muestra la matriz Enterprise: una columna por táctica y, debajo, sus técnicas. Desde el menú superior se accede a las otras matrices, a los grupos, al software, a las campañas, a las mitigaciones y a las estrategias de detección. La versión consultada aparece al pie de cada página; cópiala en tu registro.

Cada página de técnica tiene siempre la misma estructura:

| Apartado | Qué encontrarás | Para qué te sirve |
|---|---|---|
| Cabecera | Identificador, tácticas, plataformas y versión de la técnica | Saber en qué columnas aparece y en qué sistemas se aplica |
| Descripción | Explicación del comportamiento | Comprobar que lo que viste encaja de verdad |
| Subtécnicas | Variantes más concretas | Bajar al nivel que sostenga tu evidencia |
| Procedure Examples | Usos documentados, con el grupo o el software y la referencia | Comparar lo observado con casos publicados |
| Mitigations | Medidas con su identificador `M####` | Proponer acciones defensivas |
| Detection Strategy | Estrategias `DET####` y analíticas `AN####` | Saber qué registros mirar |
| References | Informes citados | Ir a la fuente primaria |

### Procedimiento para buscar una técnica

1. Escribe con tus palabras qué hizo el atacante y para qué. Por ejemplo: «utilizó una cookie robada para entrar en el correo web».
2. Busca por palabras clave en el buscador de la web («web session cookie») o recorre la táctica que corresponde al objetivo.
3. Abre las candidatas y lee la descripción completa, no solo el título. En el ejemplo aparecerán [T1539](https://attack.mitre.org/techniques/T1539/), que describe el robo, y [T1550.004](https://attack.mitre.org/techniques/T1550/004/), que describe el uso.
4. Revisa dos o tres procedimientos de ejemplo para confirmar que hablan de lo mismo.
5. Anota identificador, nombre en inglés, táctica, versión y la evidencia de tu caso.

Si una técnica ha cambiado de nombre o de táctica entre versiones, la web de ATT&CK conserva las versiones anteriores. Si citas un informe antiguo que habla de *Defense Evasion*, explica que esa táctica se dividió en la v19.

### Datos en formato STIX

ATT&CK se publica también como datos estructurados en STIX 2.1 en el repositorio [attack-stix-data](https://github.com/mitre-attack/attack-stix-data). Así lo cargan Navigator, MISP u OpenCTI. Para las prácticas no hace falta descargarlo; es útil saber que existe cuando en el Tema 8 automatices consultas.

## ATT&CK Navigator: construir y comparar capas

### Cómo funciona

Navigator es una aplicación que se ejecuta en tu navegador. Carga la base de ATT&CK y te deja seleccionar técnicas, darles una puntuación, un color y un comentario. Todo eso forma una capa, que se exporta como archivo JSON. La versión pública no necesita cuenta.

### Crear una capa

1. Abre Navigator, pulsa **Create New Layer** y elige **Enterprise**.
2. Pon nombre a la capa con el menú **Layer Information** y escribe en la descripción qué significa cada puntuación. Sin esa explicación, otra persona no podrá interpretarla.
3. Busca una técnica con el icono de búsqueda o haz clic sobre ella en la matriz para seleccionarla.
4. Con la técnica seleccionada, asigna una **score** y añade un **comment** con la referencia de la evidencia (por ejemplo, `MAR-O03`).
5. Activa **show sub-techniques** cuando trabajes con subtécnicas, para ver dónde caen.
6. Exporta con **download single layer as json**. También puedes generar una imagen con **render layer to SVG** o una hoja de cálculo para un informe.

### Abrir y comparar capas

Para abrir una capa ya preparada, como `capa-boletin.json`, usa **Open Existing Layer** → **Upload from local**. Para comparar dos capas abiertas, utiliza **Create Layer from other layers**. Cada capa recibe una letra (`a`, `b`…) y en **score expression** escribes una operación, por ejemplo `a - b`. La capa resultante resalta las técnicas con puntuación en `a` que no la tienen en `b`.

Fíjate en que la comparación opera con números, no con significados. Si en una capa el 2 significa «observado» y en otra «detectado», la resta no tiene sentido. Antes de comparar, comprueba que las dos capas usan la misma escala.

### Uso seguro

La versión pública procesa la capa en tu navegador, pero no conviene acostumbrarse a cargar en ella información de organizaciones reales. Para trabajo profesional se instala una copia propia desde el [repositorio oficial de Navigator](https://github.com/mitre-attack/attack-navigator), donde también está la [guía de uso](https://github.com/mitre-attack/attack-navigator/blob/master/USAGE.md). En Marea todos los datos son ficticios y puedes usar la versión pública.

## CyberChef: neutralizar y comprobar sin abrir

CyberChef es una aplicación web del GCHQ británico para transformar datos mediante «recetas»: cadenas de operaciones que se aplican en orden. Todo el procesamiento ocurre en tu navegador, sin enviar el contenido a un servidor, y puede descargarse para usarlo sin conexión.

| Operación | Qué hace | Uso en el tema |
|---|---|---|
| **Defang URL** | Convierte `https://dominio.example` en `hxxps://dominio[.]example` | Preparar indicadores para un informe |
| **Defang IP Addresses** | Convierte `203.0.113.61` en `203.0.113[.]61` | Igual, para direcciones |
| **Fang URL** | Restituye el valor original | Preparar una copia para una herramienta de búsqueda |
| **Extract URLs**, **Extract domains**, **Extract IP addresses** | Saca indicadores de un texto | Revisar un boletín largo |
| **SHA2** con tamaño 256 | Calcula una huella SHA-256 | Comprobar las huellas ficticias de Marea |

Para la práctica 1 escribe `MAR-muestra-ficticia-zip` en la entrada, añade la operación **SHA2**, elige 256 y compara el resultado con MAR-I06. Fíjate en que no has abierto ningún archivo: has calculado la huella de un texto.

## MISP y OpenCTI: plataformas para compartir

**MISP** es una plataforma de código abierto para compartir inteligencia de amenazas dentro de una organización o de una comunidad. La información se organiza en **eventos**, que agrupan **atributos** (indicadores) y **objetos** (conjuntos de atributos relacionados). Las **taxonomías** permiten etiquetar, por ejemplo con TLP, y las **galaxias** relacionan los eventos con conocimiento externo, incluido ATT&CK. Las **listas de advertencia** (*warninglists*) avisan cuando un indicador coincide con infraestructura conocida y legítima, como resolvedores DNS públicos o rangos de grandes proveedores: son una ayuda directa contra falsos positivos como MAR-I04.

**OpenCTI** organiza la inteligencia como un grafo de conocimiento basado en STIX 2.1: actores, campañas, indicadores, técnicas y relaciones entre ellos. Se alimenta mediante conectores con ATT&CK, MISP y otras fuentes.

Ninguna de las dos se instala en las prácticas. Lo importante es entender qué hacen: guardan la información con su contexto y sus reglas de difusión. Si en una organización encuentras un evento con TLP:AMBER, la plataforma te deja verlo, pero la etiqueta sigue limitando a quién puedes reenviarlo.

## Feeds abiertos: abuse.ch y AlienVault OTX

**abuse.ch** mantiene varios proyectos comunitarios. [URLhaus](https://urlhaus.abuse.ch/) recoge URL utilizadas para distribuir malware; [ThreatFox](https://threatfox.abuse.ch/) reúne indicadores asociados a familias de malware; [MalwareBazaar](https://bazaar.abuse.ch/) comparte muestras. **AlienVault OTX** organiza la información en *pulses*: conjuntos de indicadores con una descripción, creados por su comunidad.

Cuando consultes estos servicios, fíjate en tres datos de cada entrada: quién la aportó, cuándo se vio por primera y última vez y qué contexto incluye. Una entrada sin contexto se trata con la misma prudencia que MAR-F02. MalwareBazaar distribuye malware real: en esta asignatura no se descargan muestras.

## VirusTotal: buscar no es subir

VirusTotal analiza archivos, URL, dominios y direcciones con numerosos motores y conserva los informes. Hay dos acciones muy distintas:

| Acción | Qué ocurre | En la asignatura |
|---|---|---|
| Buscar una huella, un dominio o una IP | Lees un informe que ya existe | Permitido para indicadores públicos de casos reales |
| Subir un archivo o una URL | El contenido queda disponible para la comunidad y los clientes del servicio | No se suben documentos internos ni archivos de terceros |

Una detección de un motor no confirma que algo sea malicioso, y cero detecciones no prueban que sea seguro. Las huellas de Marea son ficticias: buscarlas no tiene sentido y no forma parte de la práctica.

## Registro de las consultas

Cada consulta se anota en el [registro de práctica](casos/operacion-marea/registro-practica.md): fecha y zona horaria, herramienta, qué buscaste, qué obtuviste y qué no permite concluir. Si una herramienta no está disponible o exige una cuenta que no tienes, anótalo como limitación; no es un resultado vacío.

[Volver al tema](README.md) · [Situación y recorrido de Marea](casos/operacion-marea/README.md)
