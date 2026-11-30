# Herramientas · Automatización del analista

[Volver al tema](README.md) · [Definiciones](definiciones.md) · [Referencias](recursos.md)

Primero defines la pregunta, la fase del ciclo y lo que está permitido enviar a cada servicio; después eliges la herramienta. Este catálogo reúne herramientas de procesamiento, gestión y automatización, y recuerda las de temas anteriores cuando encajan en un flujo. No necesitas instalarlas todas: las prácticas se resuelven con Operación Telar y su script local, sin cuentas externas ni conexiones.

## Selección según la fase

| Fase | Pregunta | Opción adecuada | Límite que debe registrarse |
|---|---|---|---|
| Planificación | ¿Cómo conservo el plan y sus cambios? | Git y Markdown | El historial registra cambios, no autorizaciones |
| Obtención | ¿Qué servicio responde a la pregunta? | Herramientas de los temas 3 a 5; feeds como abuse.ch u OTX | Condiciones de uso, límites de consulta y datos enviados |
| Procesamiento | ¿Cómo limpio y comparo pocos datos de forma visual? | Hoja de cálculo, CyberChef | Conversión automática de tipos y fórmulas; operaciones aplicadas sin registro |
| Procesamiento | ¿Cómo extraigo campos de un JSON? | jq | La expresión decide qué campos se pierden |
| Procesamiento | ¿Cómo repito la misma limpieza sobre muchas filas? | Python con pandas, Node sin dependencias, PowerShell | Reglas, versión y parámetros deben quedar documentados |
| Análisis | ¿Cómo relaciono entidades y fuentes? | Maltego | Cada enlace necesita fuente y fecha |
| Análisis | ¿Cómo represento técnicas observadas? | ATT&CK Navigator (Tema 6) | Una capa no prueba que la técnica ocurriera |
| Análisis y difusión | ¿Cómo gestiono y comparto indicadores con otras organizaciones? | MISP u OpenCTI | Etiqueta de difusión, niveles de distribución y calidad de lo importado |
| Automatización de obtención | ¿Cómo lanzo muchas consultas OSINT a la vez? | SpiderFoot (Tema 4) | Los módulos activos determinan qué contacto se produce |
| Ejecución periódica | ¿Cómo repito una tarea cada cierto tiempo? | Programador de tareas o `cron` | Idempotencia, registro y gestión de errores |
| Orquestación | ¿Cómo encadeno servicios sin programar? | n8n u otro orquestador visual | Dónde se guardan las credenciales y qué datos salen de cada nodo |

## CyberChef: transformar datos en el navegador

**CyberChef** es una aplicación web de GCHQ, de código abierto, que encadena operaciones sobre un texto: decodificar Base64, extraer URL, calcular huellas o convertir formatos. Cada cadena de operaciones es una **receta** que puede guardarse y compartirse, lo que la hace reproducible.

Al abrirla verás cuatro zonas: la lista de operaciones a la izquierda, la receta en el centro, la entrada arriba a la derecha y la salida debajo. Arrastras las operaciones a la receta y se aplican en orden, de arriba abajo.

Operaciones útiles en este tema:

| Operación | Uso |
|---|---|
| `Defang URL`, `Defang IP Addresses` | Neutralizar indicadores antes de pegarlos en un informe o ticket |
| `Fang URL` | Restaurar un valor neutralizado para compararlo |
| `Extract URLs`, `Extract domains`, `Extract IP addresses` | Obtener indicadores de un texto largo |
| `SHA2` | Calcular la huella SHA-256 de un texto de prueba |
| `To Lower case` | Normalizar dominios |

CyberChef procesa los datos en el propio navegador. Para material confidencial se usa una copia local descargada desde su repositorio oficial, sin depender de una instancia de terceros. Guarda la receta junto a los resultados: es la forma más sencilla de explicar qué transformación aplicaste.

Descarga y código: [repositorio de CyberChef](https://github.com/gchq/CyberChef) · [versión web oficial](https://gchq.github.io/CyberChef/).

## jq: extraer campos de JSON

**jq** es un programa de línea de comandos que filtra y transforma JSON. Recibe un documento y una expresión, y devuelve el resultado. Es la forma más directa de leer la respuesta de una API sin abrirla en un editor.

Con el informe del caso, desde la carpeta `casos/operacion-telar`:

```bash
# Tipo, valor y fechas de cada indicador, separados por tabuladores
jq -r '.indicadores[] | [.id, .tipo, .valor, .observado_hasta_utc] | @tsv' datos/informe-sectorial.json

# Solo los dominios
jq -r '.indicadores[] | select(.tipo == "dominio") | .valor' datos/informe-sectorial.json
```

La expresión decide qué se conserva: un campo que no se selecciona desaparece de la salida sin aviso. Por eso anota en la bitácora la expresión que utilizaste junto con el resultado. Manual: [jq Manual](https://jqlang.org/manual/).

## Python con pandas, Node o PowerShell: scripts propios

Un script propio es la opción más transparente cuando la regla es específica del encargo. Elige el lenguaje que mejor conozcas y evita dependencias que no necesites.

- **Python con pandas** trabaja con tablas en memoria: lectura de CSV, agrupaciones y uniones. Conviene leer los identificadores como texto (`dtype=str`) para que no se conviertan en números ni pierdan ceros. Documentación: [pandas](https://pandas.pydata.org/docs/).
- **Node** incluye en su biblioteca estándar lectura de archivos y cálculo de huellas (`node:crypto`), suficiente para el script del caso. Documentación: [Node.js crypto](https://nodejs.org/api/crypto.html).
- **PowerShell** ofrece `Import-Csv`, `Group-Object` y `Get-FileHash`, útiles para comprobaciones rápidas en Windows.

```python
import pandas as pd
feed = pd.read_csv("datos/feed-comunitario.csv", dtype=str)
feed["valor_norm"] = feed["valor"].str.strip().str.lower()
print(feed.groupby(["tipo", "valor_norm"]).size())
```

Sea cual sea el lenguaje, fíjate en que un buen script de trabajo cumple cinco condiciones: no contiene claves, registra versión y parámetros, distingue errores de resultados vacíos, no modifica los datos originales y produce la misma salida con las mismas entradas.

## Operación Telar: el script del caso

[correlacionar.mjs](casos/operacion-telar/correlacionar.mjs) es un ejemplo completo y legible. Desde la raíz del repositorio:

```powershell
node contenidos/08-herramientas-y-automatizacion/casos/operacion-telar/correlacionar.mjs
node contenidos/08-herramientas-y-automatizacion/casos/operacion-telar/correlacionar.mjs --ventana-horas 48
node contenidos/08-herramientas-y-automatizacion/casos/operacion-telar/correlacionar.mjs --verificar
```

Lee solo archivos locales, no realiza conexiones y escribe en `salida/`, carpeta excluida del repositorio. Sus reglas están comentadas en el propio código: léelas antes de ejecutarlo, igual que harías con cualquier programa que vayas a usar en un caso real.

## MISP: compartir indicadores con contexto

**MISP** es una plataforma de código abierto para almacenar y compartir información de amenazas. Organiza la información en **eventos** (un incidente, una campaña, un informe) que contienen **atributos** (un dominio, una huella, una URL) y **objetos** que agrupan atributos relacionados. Cada atributo puede marcarse para uso en detección y llevar etiquetas, incluida la de TLP.

Tres funciones la hacen útil en un flujo:

- **Niveles de distribución y grupos de compartición**, que limitan qué organizaciones reciben cada evento.
- **Feeds**, que importan listas externas de forma periódica.
- **Warninglists**, que avisan cuando un atributo coincide con valores conocidos por generar falsos positivos, como resolvedores públicos o dominios muy populares.

Importar un feed en MISP no lo valida: la plataforma conserva lo que recibe. Antes de activar la exportación automática hacia sistemas de bloqueo, revisa las warninglists, la antigüedad de los atributos y las condiciones de la fuente. Documentación: [MISP Project](https://www.misp-project.org/documentation/) · [listas de feeds](https://www.misp-project.org/feeds/) · [warninglists](https://github.com/MISP/misp-warninglists).

## OpenCTI: el conocimiento como grafo STIX

**OpenCTI** es una plataforma de código abierto que organiza la inteligencia de amenazas como un grafo basado en STIX 2.1: indicadores, observables, malware, campañas, actores, técnicas de ATT&CK e informes, con relaciones entre ellos. Los **conectores** importan datos de otras fuentes (por ejemplo, de MISP o de ATT&CK) y exportan resultados.

Su gran ventaja es que relaciona un indicador con el comportamiento y el informe que lo justifican, en lugar de mantener listas sueltas. Su riesgo es el mismo que el de cualquier grafo: una relación importada parece igual de sólida que una relación contrastada. Cada relación debe conservar su fuente y su confianza. Documentación: [OpenCTI](https://docs.opencti.io/latest/) · [repositorio](https://github.com/OpenCTI-Platform/opencti).

## SpiderFoot y Maltego en un flujo automatizado

Ambas herramientas se presentaron en el [Tema 4](../04-osint-tecnico-infraestructura-y-exposicion/herramientas.md).

- **SpiderFoot** automatiza la obtención mediante módulos. En un flujo se fija la lista de módulos permitidos antes de ejecutar y se exportan los resultados con su módulo de origen. Ejecutar todos los módulos disponibles no es una configuración neutra: algunos contactan con el objetivo. Repositorio: [SpiderFoot](https://github.com/smicallef/spiderfoot).
- **Maltego** organiza entidades y relaciones. En un flujo sirve como fase de análisis sobre datos ya normalizados; las transformaciones automáticas se tratan como obtención y se registran. Web: [Maltego](https://www.maltego.com/).

## Git: versionar el trabajo

**Git** registra cada cambio de los archivos de un proyecto con fecha, autor y mensaje. Para ti como analista ofrece tres ventajas: reconstruir qué versión del script produjo un resultado, comparar versiones de un informe y recuperar un estado anterior.

Buenas prácticas:

1. Separar en carpetas los datos originales, los datos procesados y las salidas.
2. Añadir a `.gitignore`, antes del primer *commit*, las carpetas de salida y cualquier archivo `.env`.
3. Escribir mensajes que expliquen el porqué del cambio.
4. No versionar datos personales ni material con TLP que no permita su publicación, aunque el repositorio sea privado.

Ten presente que una clave subida por error sigue en el historial aunque la borres después: hay que revocarla y sustituirla. Las plataformas de alojamiento ofrecen detección de secretos, como el [secret scanning de GitHub](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning), pero esa detección llega cuando el secreto ya está publicado. Documentación: [Git](https://git-scm.com/docs).

## Programador de tareas y cron: ejecuciones periódicas

El **Programador de tareas** de Windows y **cron** en sistemas tipo Unix ejecutan un programa según un calendario. Una línea de `crontab` como `0 7 * * 1-5` indica las 07:00 de lunes a viernes.

Antes de programar una tarea:

- comprueba que el script es idempotente y no duplica filas;
- haz que escriba un registro de ejecución con fecha y resultado, también cuando falla;
- respeta los límites de las APIs y espacia las consultas;
- define quién recibe el aviso de error y quién revisa la salida;
- usa una cuenta del sistema con los permisos mínimos.

Documentación: [Programador de tareas](https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-start-page) · [crontab(5)](https://man7.org/linux/man-pages/man5/crontab.5.html).

## n8n y orquestadores visuales

**n8n** es una herramienta de automatización que encadena **nodos** en un diagrama: un disparador (una hora, un correo, una petición), consultas a servicios y acciones. Permite construir flujos sin programar cada paso y puede instalarse en un equipo propio.

Esa facilidad tiene un precio: se pierde control. Cada nodo que llama a un servicio externo envía datos fuera; las credenciales quedan guardadas en la plataforma; y un flujo visual puede ocultar reglas que en un script estarían escritas. Si se usa, se documenta cada nodo como un paso del flujo, se guarda el flujo exportado junto al proyecto y se mantiene la revisión humana antes de cualquier acción. Documentación: [n8n](https://docs.n8n.io/).

## Fuentes de indicadores para integrar

Las fuentes de los temas 4 a 6 que ofrecen API o descargas pueden integrarse en un flujo, siempre dentro de sus condiciones:

| Fuente | Qué aporta | Condición que se revisa |
|---|---|---|
| [URLhaus](https://urlhaus.abuse.ch/) y [ThreatFox](https://threatfox.abuse.ch/) de abuse.ch | URL e indicadores asociados a malware, con fecha y etiquetas | Términos de uso y antigüedad de cada entrada |
| [AlienVault OTX](https://otx.alienvault.com/) | *Pulses* comunitarios con indicadores y descripción | Calidad variable según quien publica |
| [VirusTotal](https://docs.virustotal.com/reference/public-vs-premium-api) | Informes de archivos, dominios, IP y URL | API pública limitada y sin uso comercial; lo que se sube puede ser visible |
| [Datos STIX de ATT&CK](https://github.com/mitre-attack/attack-stix-data) | Técnicas, grupos y relaciones en STIX 2.1 | Versión del marco utilizada |

No se consultan en estos servicios los indicadores de Telar, que son ficticios.

[Volver al tema](README.md) · [Situación y recorrido de Telar](casos/operacion-telar/README.md)
