# Definiciones · Tema 8

Herramientas y automatización del analista. Estas definiciones explican el vocabulario utilizado en este tema. Se conservan los términos profesionales junto a su significado en palabras comunes.

[Volver al tema](README.md) · [Índice de la asignatura](../../README.md)

## Términos

- [Automatización y correlación](#automatización-y-correlación)
- [Flujo de trabajo](#flujo-de-trabajo)
- [API y módulo](#api-y-módulo)
- [JSON, CSV y RFC](#json-csv-y-rfc)
- [Grafo, entidad y transformación](#grafo-entidad-y-transformación)
- [Alcance](#alcance)
- [Obtención](#obtención)
- [Evidencia](#evidencia)
- [Bitácora](#bitácora)
- [Trazabilidad](#trazabilidad)
- [Limitación](#limitación)
- [Feed de indicadores](#feed-de-indicadores)
- [Normalización y forma canónica](#normalización-y-forma-canónica)
- [Deduplicación y clave](#deduplicación-y-clave)
- [Neutralización de indicadores](#neutralización-de-indicadores)
- [Ventana temporal](#ventana-temporal)
- [Vigencia y caducidad de un indicador](#vigencia-y-caducidad-de-un-indicador)
- [Falso positivo y falso negativo](#falso-positivo-y-falso-negativo)
- [Infraestructura compartida](#infraestructura-compartida)
- [Lista de contexto o warninglist](#lista-de-contexto-o-warninglist)
- [Independencia de fuentes](#independencia-de-fuentes)
- [Autenticación y clave de API](#autenticación-y-clave-de-api)
- [Límite de uso de una API](#límite-de-uso-de-una-api)
- [Paginación](#paginación)
- [Código de respuesta](#código-de-respuesta)
- [Variable de entorno y gestor de secretos](#variable-de-entorno-y-gestor-de-secretos)
- [Reproducibilidad](#reproducibilidad)
- [Idempotencia](#idempotencia)
- [Registro de ejecución](#registro-de-ejecución)
- [Huella o hash](#huella-o-hash)
- [Tarea programada](#tarea-programada)
- [STIX](#stix)
- [MISP y OpenCTI](#misp-y-opencti)
- [TLP](#tlp)
- [IA generativa](#ia-generativa)
- [Revisión humana](#revisión-humana)
- [Condición de parada](#condición-de-parada)
- [Libro de códigos](#libro-de-códigos)
- [Intervalo de confianza de una proporción](#intervalo-de-confianza-de-una-proporción)

### Automatización y correlación

La **automatización** utiliza programas para repetir tareas. La **correlación** compara datos y busca relaciones entre ellos. Una relación encontrada automáticamente necesita comprobación; no demuestra por sí sola una causa común.

### Flujo de trabajo

Secuencia de tareas, decisiones y registros que permite pasar de una pregunta al resultado. Automatizar una parte no elimina la necesidad de comprobar los datos y explicar las decisiones.

### API y módulo

Una **API** permite que un programa consulte funciones o datos de otro servicio. Un **módulo** es una parte de una herramienta que realiza una tarea concreta. En una herramienta OSINT hay que revisar qué fuentes consulta cada módulo y qué datos envía.

### JSON, CSV y RFC

**JSON** es un formato de datos organizado mediante campos y valores. **CSV** guarda tablas como texto separado por un delimitador. Una **RFC** es un documento de la serie técnica utilizada para describir protocolos y otros aspectos de Internet; no todas las RFC tienen la misma condición de estándar.

### Grafo, entidad y transformación

Un **grafo** representa objetos y relaciones mediante puntos y enlaces. Cada objeto es una **entidad**, como una organización o un dominio. En Maltego, una **transformación** consulta una fuente o realiza una operación a partir de una entidad y devuelve resultados. Cada enlace necesita una fuente que explique su significado.

### Alcance

Límites del trabajo: objetivos, preguntas, fuentes, periodo y acciones permitidas. Encontrar una nueva pista no amplía por sí solo lo que se puede investigar.

### Obtención

Recogida de los datos que hacen falta para responder al encargo. Puede consistir en leer muestras entregadas, consultar un registro o buscar una publicación, según el alcance.

### Evidencia

Material que permite apoyar o comprobar una afirmación. Debe conservar su origen, su fecha y las limitaciones de lo que permite concluir.

### Bitácora

Registro que se escribe mientras se investiga. Recoge qué se hizo, cuándo, para qué, con qué fuente, qué se encontró y qué se decidió después.

### Trazabilidad

Posibilidad de reconstruir el origen de la información y los pasos de la investigación. En los temas se explica como «registro del origen y los pasos seguidos» o «registro de la investigación».

### Limitación

Condición que reduce lo que puede afirmarse: faltan datos, una fuente no está disponible o la observación es antigua. Algunas lecturas utilizan «laguna de información» para referirse a información que falta; en este repositorio se prefiere «limitación» o «información pendiente».

### Feed de indicadores

Lista de indicadores que una fuente publica y actualiza de forma periódica, a menudo en CSV, JSON o STIX. Un feed aporta volumen y rapidez; no siempre explica cómo se observó cada valor ni si copia a otra fuente.

### Normalización y forma canónica

La **normalización** transforma los datos para que lo mismo se escriba siempre igual: sin espacios sobrantes, en minúsculas cuando corresponde, con fechas en UTC. El resultado es la **forma canónica**. Un valor que no puede normalizarse se aparta con su motivo; no se corrige por intuición.

### Deduplicación y clave

La **deduplicación** identifica registros que representan lo mismo para no contarlos varias veces. La **clave** es la combinación de campos que decide qué es «lo mismo», por ejemplo tipo, valor normalizado y fuente. Cambiar la clave cambia el recuento.

### Neutralización de indicadores

Forma de escribir un indicador para que no pueda abrirse por accidente, como `hxxp://` o `ejemplo[.]example`. En inglés se llama *defang*; la operación inversa, *refang*, se hace solo en memoria para comparar valores.

### Ventana temporal

Margen de tiempo, antes y después del periodo en que se observó un indicador, dentro del cual una alerta se considera relacionada en el tiempo. Su tamaño es una decisión del analista, se registra y cambia el resultado.

### Vigencia y caducidad de un indicador

La **vigencia** es el periodo en que un indicador sigue siendo útil para detectar una actividad. Un indicador **caducado** es antiguo respecto del corte de información: puede haber cambiado de uso o de titular. La antigüedad no lo convierte en inocuo ni en relevante; obliga a revisarlo.

### Falso positivo y falso negativo

Un **falso positivo** marca como sospechoso algo legítimo. Un **falso negativo** deja sin marcar algo relevante. Una regla de exclusión mal escrita puede producir falsos negativos al ocultar indicadores que sí importan.

### Infraestructura compartida

Servicios que atienden a muchos clientes a la vez, como redes de distribución de contenidos, alojamientos compartidos o resolvedores públicos. Que un atacante use una dirección de ese tipo no convierte en maliciosa cualquier conexión a ella.

### Lista de contexto o warninglist

Relación de valores conocidos que suelen producir falsos positivos o que pertenecen a la propia organización o a proveedores legítimos. MISP llama *warninglists* a sus listas de este tipo. Cada entrada necesita motivo y fecha de revisión.

### Independencia de fuentes

Dos fuentes son independientes para una afirmación cuando la han obtenido por separado. Si una declara copiar a la otra, ambas cuentan como un único origen. Un programa solo puede valorarlo si la fuente informa de su origen.

### Autenticación y clave de API

La **autenticación** comprueba quién realiza una consulta. Una **clave de API** es un secreto que identifica a la cuenta y sus permisos. No se publica, no se escribe en el código y se revoca si se expone.

### Límite de uso de una API

Número máximo de consultas permitidas en un periodo, por ejemplo por minuto o por día, junto con otras condiciones de uso. Superarlo produce rechazos que no deben confundirse con resultados vacíos.

### Paginación

División de una respuesta larga en páginas que se piden por separado. Analizar solo la primera página puede dejar fuera la mayor parte de los resultados.

### Código de respuesta

Número que devuelve un servicio web para indicar el resultado de una petición. Por ejemplo, 200 indica éxito, 401 o 403 falta de autorización, 404 recurso no encontrado y 429 límite superado. Solo una respuesta válida sin coincidencias permite hablar de «sin resultados».

### Variable de entorno y gestor de secretos

Una **variable de entorno** es un valor que el sistema entrega al programa al ejecutarse, sin estar escrito en el código. Un **gestor de secretos** guarda claves con control de acceso y registro de uso. Ambos evitan que una clave termine en un repositorio.

### Reproducibilidad

Capacidad de obtener la misma salida con las mismas entradas, versión del programa y parámetros. Exige conservar esos tres elementos y la huella de la salida.

### Idempotencia

Propiedad de un proceso que, ejecutado varias veces con las mismas entradas, deja el mismo resultado que ejecutado una vez. Evita que una tarea repetida duplique datos.

### Registro de ejecución

Archivo que el programa escribe en cada ejecución con fecha, versión, parámetros, huellas de entradas y salidas, recuentos y registros descartados. Complementa la bitácora del analista, que explica el porqué de cada ejecución.

### Huella o hash

Valor calculado sobre el contenido de un archivo que cambia si el contenido cambia. SHA-256 es la referencia principal; MD5 se conserva como comprobación complementaria, sin valor como garantía criptográfica. Una huella no prueba que el contenido sea verdadero.

### Tarea programada

Ejecución automática de un programa a intervalos, mediante el Programador de tareas de Windows o `cron`. Antes de programarla se comprueba que es idempotente, que registra cada ejecución y que distingue errores de resultados vacíos.

### STIX

Siglas de *Structured Threat Information Expression*, estándar de OASIS para representar inteligencia de amenazas mediante objetos como indicador, malware, campaña o técnica, y relaciones entre ellos. La versión 2.1 utiliza JSON.

### MISP y OpenCTI

Plataformas de código abierto para gestionar y compartir inteligencia de amenazas. **MISP** organiza la información en eventos y atributos y permite compartirla entre organizaciones. **OpenCTI** organiza el conocimiento como un grafo basado en STIX 2.1. Ninguna valida por sí sola lo que se introduce.

### TLP

Siglas de *Traffic Light Protocol*. Sistema de etiquetas que indica con quién puede compartirse una información. Las etiquetas y sus condiciones se explican en el Tema 2; no sustituyen las demás obligaciones legales o de acceso.

### IA generativa

Sistemas que producen texto, código u otros contenidos a partir de instrucciones. Pueden inventar datos o referencias y retener lo que se les envía. Sus respuestas no son fuentes de hechos y su uso se registra.

### Revisión humana

Punto del flujo en el que una persona comprueba una salida automática antes de que se convierta en decisión, como bloquear un indicador o incluirlo en un informe.

### Condición de parada

Situación definida de antemano que obliga a detener el flujo y consultar: datos personales imprevistos, una fuente fuera de alcance, errores repetidos o cambios no explicados en las huellas.

### Libro de códigos

Conjunto de reglas escritas que dice cómo clasificar cada caso de una muestra: qué cuenta como presente, qué no y cómo se resuelven los casos dudosos. Permite que otra persona repita la clasificación y compare resultados.

### Intervalo de confianza de una proporción

Rango de valores entre los que probablemente está el porcentaje real cuando se ha medido en una muestra. Cuanto más pequeña es la muestra, más ancho es el intervalo. No confundir con el nivel de confianza de una valoración de inteligencia del Tema 7.

[Volver al tema](README.md) · [Volver al índice de términos](#términos)
