# Herramientas y automatización del analista

[Índice de la asignatura](../../README.md) · [Definiciones de este tema](definiciones.md)

## Organización del tema

Esta página contiene la explicación principal. Los cinco ejercicios de **Operación Telar** se abren en los puntos indicados y se resuelven en archivos separados. Cada ejercicio incluye un enlace para regresar al apartado siguiente. El [catálogo de herramientas](herramientas.md) y las [referencias](recursos.md) amplían las explicaciones; no es necesario recorrerlos completos para continuar la lectura.

1. [Objeto de estudio y alcance](#objeto-de-estudio-y-alcance)
2. [Herramientas por fase del ciclo de inteligencia](#herramientas-por-fase-del-ciclo-de-inteligencia)
3. [Qué conviene automatizar](#qué-conviene-automatizar)
4. [Normalización, deduplicación y neutralización](#normalización-deduplicación-y-neutralización)
5. [Correlación de datos y falsos positivos](#correlación-de-datos-y-falsos-positivos)
6. [APIs, claves y límites de uso](#apis-claves-y-límites-de-uso)
7. [Reproducibilidad, registro de ejecución e integridad](#reproducibilidad-registro-de-ejecución-e-integridad)
8. [Formatos de intercambio: CSV, JSON, STIX y MISP](#formatos-de-intercambio-csv-json-stix-y-misp)
9. [IA generativa dentro del flujo](#ia-generativa-dentro-del-flujo)
10. [Construcción de un flujo de trabajo propio](#construcción-de-un-flujo-de-trabajo-propio)
11. [Medir una muestra: qué apartados usan los informes profesionales](#medir-una-muestra-qué-apartados-usan-los-informes-profesionales)
12. [Casos de referencia](#casos-de-referencia)
13. [Cierre de la asignatura](#cierre-de-la-asignatura)

## Objeto de estudio y alcance

En el [Tema 6](../06-threat-intelligence-y-mitre-attck/README.md) se separaron indicadores y comportamientos; en el [Tema 7](../07-analisis-y-elaboracion-de-informes/README.md), hipótesis, confianza e informe. En este tema veremos cómo llegan los datos a esa mesa de trabajo y qué parte del recorrido puede hacer un programa por ti.

Un equipo pequeño recibe en una misma jornada un feed comunitario, un informe sectorial y las alertas de su propio centro de operaciones. Los tres hablan de dominios, direcciones y archivos. Algunos valores están escritos de forma distinta, otros se repiten y algunos pertenecen a servicios que usa media Internet. Copiar y pegar en una hoja de cálculo funciona con diez filas. Con mil, aparecen errores que nadie ve y decisiones que nadie puede reconstruir después.

El objetivo de este tema es **elegir herramientas según la fase y la pregunta, automatizar las tareas repetitivas con reglas explícitas y conservar el registro necesario para revisar cada resultado**. Conviene quedarse desde el principio con una idea clave: la automatización no decide qué significa una coincidencia ni sustituye la autorización. Lo que hace es ordenar el trabajo para que el análisis empiece con datos limpios y con un registro de cada paso.

El caso [Operación Telar](casos/operacion-telar/README.md#situación) plantea ese escenario en **Sauce Energía**, una entidad ficticia. Todos los indicadores usan dominios `.example` e intervalos de direcciones reservados para documentación ([RFC 2606](https://www.rfc-editor.org/rfc/rfc2606) y [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737)). No los consultes en servicios externos: no corresponden a nada real.

## Herramientas por fase del ciclo de inteligencia

### El ciclo como criterio de elección

Ante una lista larga de herramientas es fácil perderse. El ciclo del Tema 1 ofrece una forma ordenada de elegir: cada fase tiene su propia pregunta y, por tanto, necesita herramientas distintas. Desconfía de una plataforma que promete cubrir todo el ciclo: suele hacer bien una o dos fases y dejar las demás en manos de quien la usa.

![Herramientas y automatización en el ciclo de inteligencia](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/08-herramientas-en-el-ciclo.puml)

| Fase | Pregunta de la fase | Herramientas ya vistas o nuevas | Qué no resuelve la herramienta |
|---|---|---|---|
| Planificación y dirección | ¿Qué necesita saber el destinatario y con qué límites? | Plantilla de requerimiento, evaluación de licitud, git para versionar el plan | Que el encargo esté autorizado o tenga sentido |
| Obtención | ¿Qué fuentes permitidas responden a cada pregunta? | Buscadores y operadores (Tema 3), RDAP, crt.sh, Shodan y Censys (Tema 4), HIBP y proveedores con licencia (Tema 5), feeds como abuse.ch u OTX | La calidad de lo que devuelve la fuente ni el permiso para conservarlo |
| Procesamiento | ¿Cómo dejar los datos comparables? | Hoja de cálculo, CyberChef, jq, Python con pandas, Node, PowerShell | Qué unidad de recuento es la correcta para la pregunta |
| Análisis | ¿Qué significan los datos y qué explicaciones compiten? | Maltego, ATT&CK Navigator, MISP, OpenCTI, matrices de hipótesis del Tema 7 | La interpretación, la confianza ni las explicaciones alternativas |
| Difusión | ¿Qué recibe cada destinatario y por qué canal? | Plantilla de informe, Markdown, exportaciones STIX o MISP con su TLP | Qué puede compartirse con cada destinatario |
| Retroalimentación | ¿Sirvió el producto? ¿Qué hay que cambiar? | Registro de peticiones, *issues* o tablas de seguimiento, historial de git | Que alguien lea y conteste la valoración |

La tabla no es una lista de tareas: no hace falta usar todas las herramientas. En la mayoría de encargos basta con una herramienta principal por fase y otra para contrastar.

### Cinco preguntas antes de incorporar una herramienta

Antes de añadir una herramienta a tu trabajo, hazte estas preguntas:

1. **¿Qué pregunta responde?** Si no sabes decirlo, todavía no la necesitas.
2. **¿Qué datos envía y a quién?** Una consulta a un servicio externo revela qué se investiga; subir un archivo a un analizador puede hacerlo visible para terceros.
3. **¿Contacta con el objetivo?** Leer un índice existente no es lo mismo que pedir un escaneo nuevo (Tema 4).
4. **¿Qué condiciones de uso tiene?** Licencia, límites de consulta, prohibición de uso comercial o de redistribución.
5. **¿Cómo se comprueba su resultado?** Una salida que no puede contrastarse con otra fuente o con una muestra conocida no debería alimentar una decisión.

**Práctica 1:** [Telar · Herramientas por fase](casos/operacion-telar/01-herramientas-por-fase.md). Al terminar, regresa a [Qué conviene automatizar](#qué-conviene-automatizar).

## Qué conviene automatizar

Automatizar significa encargar a un programa una tarea que se repite siempre con las mismas reglas. Compensa cuando la tarea es frecuente, la regla puede escribirse sin ambigüedad y es fácil equivocarse al repetirla a mano. No compensa cuando cada caso exige criterio o cuando todavía no entiendes bien la regla: automatizar algo que no entiendes solo produce errores más rápido.

| Tarea | ¿Automatizable? | Motivo |
|---|---|---|
| Quitar espacios, unificar mayúsculas y restaurar indicadores neutralizados | Sí | La regla es exacta y se aplica igual a todas las filas |
| Detectar valores repetidos dentro de una fuente | Sí, con clave documentada | La clave decide qué es «lo mismo» y debe poder revisarse |
| Comparar indicadores con alertas internas en un intervalo de tiempo | Sí, como propuesta | El programa encuentra coincidencias; no decide si hubo compromiso |
| Marcar valores que figuran en una lista de contexto | Sí, con lista mantenida | La lista envejece y puede contener errores |
| Decidir si dos fuentes son independientes | Parcialmente | El programa solo ve lo que la fuente declara sobre su origen |
| Asignar una técnica de ATT&CK a un comportamiento | No | Requiere leer la evidencia y la definición oficial (Tema 6) |
| Elegir la hipótesis más sólida o fijar la confianza | No | Es el núcleo del análisis (Tema 7) |
| Bloquear en producción todo lo que llega en un feed | No sin revisión | Un error se propaga a todos los sistemas a la vez |

Una regla sencilla para recordar: **el programa prepara, la persona decide**. Por eso conviene que cada salida automática lleve un nombre que lo recuerde. En el caso, la columna se llama `estado_automatico` y su registro incluye el aviso de que ordena la revisión, no la sustituye.

## Normalización, deduplicación y neutralización

### Normalizar: escribir lo mismo de la misma manera

Antes de comparar, cada valor se lleva a una **forma canónica**, es decir, a una única forma de escribirlo. Fíjate en por qué importa: los fallos de esta fase no avisan. Dos filas con el mismo dominio no coinciden por una mayúscula o un espacio, y el recuento sale inflado sin que nadie lo note.

| Problema en la entrada | Ejemplo | Regla de normalización |
|---|---|---|
| Mayúsculas y espacios | `Factura-Sauce.EXAMPLE␠` | Recortar y pasar a minúsculas dominios y hosts |
| Indicador neutralizado | `factura-sauce[.]example`, `hxxp://` | Restaurar la forma original solo en memoria para comparar |
| Huella en mayúsculas | `6D65…C094` | Pasar a minúsculas los valores hexadecimales |
| Punto final de un nombre DNS | `sauce.example.` | Quitar el punto final |
| Formato imposible | `203.0.113.300` | No corregir por intuición: apartar con su motivo |

Las fechas siguen la misma lógica: se convierten a UTC y formato ISO 8601 antes de ordenar o comparar. Una hora local sin zona no se interpreta; se registra como limitación.

### Deduplicar: decidir qué es «lo mismo»

Para eliminar repetidos hay que decidir antes qué significa «lo mismo». Esa decisión se escribe como una **clave**: los campos que, si coinciden, hacen que dos filas cuenten como una. En el caso se usan dos niveles:

- **Dentro de una fuente:** `tipo + valor normalizado + fuente`. Dos filas del mismo feed con el mismo dominio son una sola aportación de ese feed.
- **Entre fuentes:** `tipo + valor normalizado`. El mismo dominio en el feed y en el informe se agrupa, pero conserva qué fuentes y registros lo mencionan.

Cuidado con un error frecuente: agrupar no es sumar confirmaciones. Como viste en el Tema 5, si el feed declara que copia el informe sectorial, dos fuentes no aportan dos observaciones independientes. El programa solo puede detectarlo si la fuente declara su origen; cuando no lo hace, la independencia queda como información pendiente.

### Neutralizar al escribir, restaurar solo para comparar

**Neutralizar** (*defang*) un indicador es escribirlo de forma que no pueda abrirse por accidente: `hxxp://203.0.113[.]45/descarga` en lugar de un enlace activo. Se aplica en informes, tickets, chats y repositorios. Las herramientas lo restauran (*refang*) solo en memoria, para comparar con otros datos.

```text
Entrada del informe:   hxxp://203.0.113[.]45/descarga/factura.zip
Forma canónica:        http://203.0.113.45/descarga/factura.zip   (solo para comparar)
Salida del programa:   hxxp://203[.]0[.]113[.]45/descarga/factura.zip
```

No hay una única convención: algunos equipos neutralizan solo el último punto y otros todos. Lo importante es que la salida no genere enlaces activos y que la convención esté documentada. Las huellas SHA-256 no se neutralizan porque no se pueden abrir.

Puedes comprobarlo tú con PowerShell sobre los archivos del caso. Compara el recuento de una agrupación ingenua con el de una agrupación con normalización mínima:

```powershell
# Desde la carpeta casos/operacion-telar
Import-Csv datos/feed-comunitario.csv | Group-Object valor | Select-Object Count, Name
# Con normalización mínima:
Import-Csv datos/feed-comunitario.csv | ForEach-Object { $_.valor.Trim().ToLower() } | Group-Object | Select-Object Count, Name
```

**Práctica 2:** [Telar · Normalización y deduplicación](casos/operacion-telar/02-normalizacion-y-deduplicacion.md). Al terminar, regresa a [Correlación de datos y falsos positivos](#correlación-de-datos-y-falsos-positivos).

## Correlación de datos y falsos positivos

### Tres formas de relacionar datos

| Forma | Ejemplo | Qué aporta | Riesgo |
|---|---|---|---|
| Por valor | El mismo dominio en el informe y en una alerta de correo | Coincidencia exacta y fácil de revisar | Un dominio legítimo también coincide |
| Por elemento derivado | La IP de un feed es el host de una URL vista en el proxy | Relaciona tipos distintos | La relación depende de cómo se extrae el host |
| Por ventana temporal | La alerta ocurre dentro del periodo en que el indicador estuvo activo, con un margen | Distingue coincidencias actuales de restos antiguos | El margen es una decisión: cambia el resultado |

La **ventana temporal** responde a una pregunta sencilla: ¿la alerta ocurrió cuando el indicador estaba en uso o mucho después? En Telar, una alerta se considera dentro de ventana si cae entre la primera observación del indicador menos el margen y la última observación más el margen. Con 24 horas, una alerta de dos días después queda fuera; con 48, entra. Ninguno de los dos valores es «el correcto». Se elige según lo que suele durar ese tipo de indicador y se anota en el registro, para que otra persona sepa por qué salió ese resultado.

### Correlación no es causa

Que una alerta coincida con un indicador demuestra que **el mismo valor aparece en ambos registros**. No demuestra que el equipo esté comprometido, que el actor del informe haya actuado en Sauce ni que la alerta sea consecuencia de la campaña. Como se vio en los [indicadores de compromiso del Tema 6](../06-threat-intelligence-y-mitre-attck/README.md#indicadores-de-compromiso), direcciones IP y dominios son indicadores que un atacante cambia con facilidad: una coincidencia sobre ellos envejece rápido.

![Revisar una coincidencia automática](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/08-revision-de-coincidencias.puml)

### Falsos positivos de feeds e infraestructura compartida

Un **falso positivo** es una alerta que marca como malicioso algo que no lo es. En inteligencia de amenazas son habituales, y casi siempre por uno de estos tres motivos:

- **Infraestructura compartida.** Redes de distribución de contenidos, alojamientos compartidos, resolvedores públicos o servicios en la nube atienden a miles de clientes. Que un señuelo se haya servido desde una IP de ese tipo no convierte en maliciosa cualquier conexión a ella.
- **Servicios legítimos mal clasificados.** Dominios de actualizaciones, acortadores o almacenamiento en la nube aparecen en informes porque un atacante los usó, no porque sean del atacante.
- **Indicadores caducados.** Un dominio de una campaña de abril puede haber cambiado de manos en noviembre.

El proyecto MISP mantiene las [*warninglists*](https://github.com/MISP/misp-warninglists), listas de valores conocidos que suelen producir falsos positivos, y las muestra como aviso cuando un indicador coincide. En Telar, la lista de contexto cumple esa función a pequeña escala. Debe tener fecha de revisión y motivo por fila: una lista de contexto sin mantenimiento es otra fuente de errores.

### La regla también puede fallar

Veamos un ejemplo que parece trivial. Una regla para reconocer el dominio propio podría ser: «todo lo que termine en `sauce.example` es nuestro». Escrita así, sin exigir el punto anterior, también marca como propio `factura-sauce.example`, que es justo el dominio parecido que usa la campaña. El error no produce un falso positivo, sino algo peor: **oculta un indicador relevante**. La regla correcta compara etiquetas completas: el valor exacto o terminado en `.sauce.example`. El script del caso permite reproducir ambas reglas para estudiarlas.

**Práctica 3:** [Telar · Correlación y falsos positivos](casos/operacion-telar/03-correlacion-y-falsos-positivos.md). Al terminar, regresa a [APIs, claves y límites de uso](#apis-claves-y-límites-de-uso).

## APIs, claves y límites de uso

Muchas fuentes que ya conoces ofrecen una **API** además de la web: Shodan, Censys, VirusTotal, HIBP, OTX o los servicios de abuse.ch. Una API permite que tu programa haga la consulta en lugar de tú. Antes de escribir la primera línea, conviene conocer cinco aspectos:

| Aspecto | Qué hay que conocer | Error típico |
|---|---|---|
| Autenticación | Si la consulta necesita clave, a qué cuenta pertenece y qué permisos tiene | Usar la clave personal para un encargo de la organización |
| Límites de uso | Peticiones por minuto y por día; condiciones de uso comercial | Superar el límite y tomar el rechazo por «sin resultados» |
| Paginación | Cómo pedir la página siguiente y cuándo se ha terminado | Analizar solo la primera página creyendo que es todo |
| Códigos de respuesta | Diferencia entre «no encontrado», «no autorizado», «límite superado» y error del servidor | Registrar un 401 o un 429 como ausencia del indicador |
| Datos enviados | Qué valor sale hacia el proveedor y si queda asociado a la cuenta | Consultar en un servicio público indicadores de un incidente confidencial |

Por ejemplo, la [API pública de VirusTotal](https://docs.virustotal.com/reference/public-vs-premium-api) limita las consultas a 500 al día y 4 por minuto, y no puede utilizarse en productos o servicios comerciales. Un script que lanza cien consultas seguidas obtendrá rechazos después de la cuarta; si no distingue el código de respuesta, el resultado parecerá un conjunto de indicadores «limpios».

### Errores no son resultados vacíos

Ya lo viste en los temas 4 y 5, pero al automatizar se vuelve crítico, porque nadie mira cada respuesta. Un programa debe distinguir al menos tres estados por consulta: **coincidencia**, **sin coincidencia en una consulta válida** y **consulta no completada**, con el motivo. Solo el segundo permite escribir «la fuente no lo conocía en esa fecha», y aun así no demuestra que el indicador sea inocuo.

### Las claves no viven en el código

Una **clave de API** es un secreto de acceso, como una contraseña para tu programa. Por eso se guarda fuera del código, normalmente en una **variable de entorno** (un valor que existe solo en la sesión del sistema) o en un gestor de secretos, y nunca se sube al repositorio:

```powershell
# PowerShell 7: se define en la sesión, no en el script ni en un archivo versionado
$env:TELAR_CLAVE_API = Read-Host -Prompt 'Clave' -MaskInput
```

```js
// En el script solo se lee el nombre de la variable
const clave = process.env.TELAR_CLAVE_API;
if (!clave) throw new Error('Falta TELAR_CLAVE_API: no se realizan consultas');
```

Si se usa un archivo `.env` local, se añade a `.gitignore` antes del primer *commit*. Una clave publicada por error se revoca de inmediato: borrarla en un *commit* posterior no la elimina del historial. La [guía de OWASP sobre gestión de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) desarrolla rotación, permisos mínimos y auditoría. El caso Toyota de 2022, en [Casos de referencia](#casos-de-referencia), muestra cuánto puede durar una clave expuesta en un repositorio público.

## Reproducibilidad, registro de ejecución e integridad

### Qué significa que un resultado sea reproducible

Imagina que alguien revisa tu informe y pregunta de dónde sale una cifra. Si puedes darle las entradas, el programa y los parámetros, y obtiene lo mismo, el resultado es **reproducible**. Para eso hay que conservar cuatro cosas:

| Elemento | Cómo se conserva en Telar |
|---|---|
| Entradas exactas | Huella SHA-256 de cada archivo de `datos/` en el registro de ejecución |
| Programa y versión | Nombre, versión del script y versión de Node en el registro |
| Parámetros | Ventana, caducidad, corte y regla de sufijo |
| Salida | Huella SHA-256 de `salida/correlacion.csv` |

El registro de ejecución es la bitácora del programa: complementa la del analista (Tema 2), no la sustituye. La bitácora humana explica **por qué** se ejecutó y qué se decidió después; el registro de ejecución, **qué** hizo exactamente el programa.

### Idempotencia

Un proceso es **idempotente** si ejecutarlo dos veces con las mismas entradas deja el mismo resultado que ejecutarlo una vez. En Telar, la salida CSV no depende de la hora de ejecución: dos ejecuciones con los mismos parámetros producen la misma huella. El registro JSON sí cambia, porque anota cuándo se ejecutó. Esa diferencia es deliberada y se explica en la práctica 4.

¿Por qué importa? Porque evita un problema habitual en tareas programadas: un script que añade filas en cada ejecución acaba duplicando indicadores y alertas sin que nadie lo note.

### Integridad del paquete

Como en el Tema 5, el caso incluye huellas SHA-256 y MD5 de sus archivos. Permiten detectar que una entrada ha cambiado antes de interpretar una diferencia en la salida. No prueban que los datos sean verdaderos ni sustituyen la custodia. MD5 se conserva como comprobación complementaria, sabiendo que ya no sirve como garantía criptográfica.

### Programar una tarea

El Programador de tareas de Windows o `cron` en sistemas tipo Unix permiten ejecutar un script a intervalos. Antes de programar una tarea se comprueba que es idempotente, que registra cada ejecución, que distingue errores de resultados vacíos y que respeta los límites de las APIs. Una tarea programada que falla en silencio es peor que no tenerla: transmite una falsa sensación de vigilancia.

**Práctica 4:** [Telar · Automatización y registro](casos/operacion-telar/04-automatizacion-y-registro.md). Al terminar, regresa a [Formatos de intercambio: CSV, JSON, STIX y MISP](#formatos-de-intercambio-csv-json-stix-y-misp).

## Formatos de intercambio: CSV, JSON, STIX y MISP

| Formato | Para qué sirve | Ventaja | Limitación |
|---|---|---|---|
| **CSV** ([RFC 4180](https://www.rfc-editor.org/rfc/rfc4180)) | Tablas simples entre herramientas y hojas de cálculo | Lo abre cualquier programa | Comillas, comas internas y codificación causan errores; no expresa relaciones |
| **JSON** ([RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)) | Respuestas de API y estructuras anidadas | Conserva listas y objetos | Cada fuente usa sus propios nombres de campo |
| **STIX 2.1** | Intercambio estandarizado de inteligencia de amenazas | Objetos y relaciones comunes: indicador, malware, campaña, actor, técnica | Exige rigor en identificadores, fechas y patrones |
| **Formato MISP** | Eventos y atributos compartidos entre instancias MISP | Etiquetas, niveles de distribución y avisos de falsos positivos | Pensado para el ecosistema MISP; se convierte a otros formatos |

**STIX** (*Structured Threat Information Expression*) es un estándar de OASIS para representar inteligencia de amenazas. Un indicador STIX no es solo un valor: incluye un patrón, fechas de validez y, si se desea, relaciones con otros objetos. Este ejemplo representa el dominio del caso:

```json
{
  "type": "indicator",
  "spec_version": "2.1",
  "id": "indicator--f6e20823-9ac5-4260-b328-0cde19453d82",
  "created": "2026-11-27T12:00:00Z",
  "modified": "2026-11-27T12:00:00Z",
  "name": "Dominio de la campaña de facturas falsas (caso ficticio)",
  "pattern": "[domain-name:value = 'factura-sauce.example']",
  "pattern_type": "stix",
  "valid_from": "2026-11-24T06:30:00Z",
  "valid_until": "2026-12-25T00:00:00Z"
}
```

`valid_from` y `valid_until` obligan a pensar en la vigencia del indicador, la misma idea que la ventana temporal. ATT&CK publica sus propios datos en STIX 2.1, lo que permite relacionar un indicador con la técnica del Tema 6 dentro de una misma estructura.

El formato no sustituye la etiqueta de difusión. Un objeto STIX o un evento MISP debe llevar su **TLP** (Tema 2) y respetar las condiciones de la fuente: en Telar, el informe sectorial está marcado como `TLP:AMBER` y sus indicadores no se publican fuera de la organización y de quienes necesiten conocerlos. La publicación del caso es posible porque todos sus datos son ficticios.

## IA generativa dentro del flujo

Los asistentes de IA generativa pueden ayudarte a escribir una expresión regular, entender un error de un script o proponer la estructura de una tabla. Pero introducen riesgos que no tienen las herramientas deterministas, las que siempre dan la misma salida para la misma entrada:

| Riesgo | Cómo aparece | Medida |
|---|---|---|
| Invención | Una técnica de ATT&CK, una CVE o una referencia que no existe; un resumen que añade datos | Comprobar cada dato en su fuente primaria; nunca citar la respuesta como fuente |
| Fuga de datos | Pegar indicadores de un incidente, nombres o un informe `TLP:AMBER` en un servicio externo | Usar solo datos ficticios o autorizados para ese servicio y esas condiciones |
| Resultado no reproducible | La misma pregunta produce respuestas distintas | Usar la IA para proponer código, y ejecutar y conservar ese código |
| Sesgo de autoridad | Aceptar una explicación porque está bien redactada | Aplicar la revisión de sesgos del Tema 7 también a la respuesta |

La forma más segura de incorporar IA a un flujo es **fuera de la cadena de datos**: ayuda a escribir o revisar el programa, y el programa revisado es el que procesa los datos. Cada uso se registra según el régimen de la actividad. Las [directrices del NCSC para el desarrollo seguro de sistemas de IA](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) y el [marco de gestión de riesgos de IA del NIST](https://www.nist.gov/itl/ai-risk-management-framework) ofrecen un contexto más amplio.

## Construcción de un flujo de trabajo propio

Un **flujo de trabajo** describe qué entra, qué se hace, qué sale, quién revisa y cuándo se para. Escríbelo antes de ejecutar nada: así evitas automatizar un desorden.

![Un flujo de trabajo con puntos de revisión](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/08-flujo-de-trabajo.puml)

| Elemento del flujo | Qué debe constar |
|---|---|
| Entradas | Fuente, formato, condiciones de uso y fecha de obtención |
| Pasos automáticos | Regla exacta, parámetros y salida de cada paso |
| Puntos de revisión humana | Qué se revisa, quién y con qué criterio |
| Condiciones de parada | Datos personales imprevistos, fuente fuera de alcance, errores repetidos de una API, cambios no explicados en las huellas |
| Salidas | Archivo, formato, destinatario y etiqueta de difusión |
| Mantenimiento | Quién actualiza listas de contexto, parámetros y dependencias, y con qué periodicidad |

Para tener un flujo propio no necesitas una plataforma. Una carpeta versionada con git, datos originales separados de los procesados, un script sin dependencias externas y una bitácora es un flujo completo, revisable y fácil de explicar en una defensa.

**Práctica 5:** [Telar · Flujo de trabajo propio](casos/operacion-telar/05-flujo-de-trabajo-propio.md). Al terminar, regresa a [Medir una muestra: qué apartados usan los informes profesionales](#medir-una-muestra-qué-apartados-usan-los-informes-profesionales).

## Medir una muestra: qué apartados usan los informes profesionales

### Medir en lugar de suponer

«Los informes profesionales siempre incluyen indicadores.» «Casi ninguno atribuye.» Son afirmaciones que se oyen a menudo y que nadie suele comprobar. Comprobarlas es un buen ejemplo de todo lo visto en este tema: una pregunta concreta, una regla escrita para obtener los datos, un formato normalizado, un script que cuenta sin equivocarse y un registro que permite a otra persona repetirlo.

En el [Tema 7](../07-analisis-y-elaboracion-de-informes/README.md#qué-incluyen-los-informes-profesionales) se presentan los resultados de una muestra de **37 informes públicos** sobre amenazas concretas, publicados entre julio y diciembre de 2026 por ocho productores. Aquí verás cómo está construida y cómo se calculan sus porcentajes. Todo está en la carpeta [muestra-informes](muestra-informes/README.md).

### Cómo está construida

| Pieza | En la muestra | Principio del tema |
|---|---|---|
| Pregunta | ¿Con qué frecuencia aparece cada apartado en un informe profesional publicado? | Herramientas elegidas por la pregunta |
| Regla de selección | Los informes más recientes de cada productor que traten de una amenaza concreta, con las exclusiones anotadas | Decisiones explícitas y revisables |
| Libro de códigos | 17 apartados, cada uno con la regla para codificar `1` o `0` y los casos dudosos resueltos por escrito | Normalizar: escribir lo mismo de la misma manera |
| Datos | Un CSV con una fila por informe, enlace, fecha y una nota que justifica la atribución | Formato abierto, legible por personas y programas |
| Script | `estadisticas.mjs`, sin dependencias: comprueba el CSV y calcula porcentajes e intervalos | Automatizar lo repetitivo, con regla explícita |
| Límites | Tamaño, productores, periodo, formato y lectura de una sola persona, documentados | Reproducibilidad y registro |

El reparto del trabajo es el mismo que en Operación Telar. **Codificar es trabajo humano**: leer cada informe y decidir si tiene, por ejemplo, evidencias de atribución exige criterio, y por eso cada `1` de los apartados de atribución tiene una justificación escrita. **Contar es trabajo del programa**: con 37 filas y 17 columnas, un recuento a mano acaba teniendo errores que nadie ve.

### Qué comprueba el script antes de contar

Antes de calcular nada, `estadisticas.mjs` se detiene si encuentra un error:

- identificadores repetidos;
- fechas que no siguen el formato `AAAA-MM-DD`;
- enlaces que no empiezan por `http`;
- códigos distintos de `0` o `1`;
- un informe que dice explicar las evidencias de su atribución (`S12 = 1`) sin atribuir a nadie (`S10 = 0`).

La última comprobación es una **regla de coherencia entre columnas**: no detecta erratas, sino contradicciones lógicas. Es el tipo de control que un script hace mejor que una persona.

```bash
cd contenidos/08-herramientas-y-automatizacion/muestra-informes
node estadisticas.mjs --verificar
node estadisticas.mjs
node estadisticas.mjs --atribucion
```

### Leer un porcentaje con su margen

El script acompaña cada porcentaje de un **intervalo de confianza del 95 %**, calculado con el método de Wilson. Con 37 informes, un 70 % puede corresponder a un valor real entre el 54 % y el 83 %. Al comparar organismos públicos (7 informes) con proveedores (30), los márgenes son aún mayores: una diferencia de 20 puntos puede deberse a un solo informe.

Este intervalo no es lo mismo que la confianza de una valoración de inteligencia del Tema 7, aunque se llamen igual. Aquí mide la precisión de un recuento; allí, la solidez de la evidencia que sostiene un juicio. Las dos ideas comparten algo: un número sin su margen promete más de lo que sabe.

### Ampliar la muestra

La forma más útil de practicar es añadir informes con las mismas reglas:

1. Elige un productor que no esté en la muestra, por ejemplo el CCN-CERT, Recorded Future o Sekoia.
2. Aplica la regla de selección y codifica sus cinco informes más recientes con el libro de códigos.
3. Añade las filas al CSV y ejecuta `--verificar`.
4. Compara los porcentajes antes y después. Si un apartado cambia mucho con cinco informes nuevos, la muestra original no bastaba para medirlo.

Si dos personas codifican los mismos informes sin ver el trabajo de la otra, los desacuerdos señalan las reglas del libro de códigos que necesitan precisión. Es el mismo principio que la revisión por pares del Tema 7, aplicado a los datos.

## Casos de referencia

Dos casos reales, bien documentados por las propias organizaciones, ilustran los riesgos de este tema sin tocar datos ajenos:

- **CrowdStrike, Channel File 291 (19 de julio de 2024):** una actualización de contenido distribuida automáticamente a los sensores Falcon para Windows provocó el bloqueo de los equipos que la recibieron. El [análisis de causa raíz del 6 de agosto de 2024](https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf) explica que una plantilla esperaba 21 campos de entrada mientras el sensor proporcionaba 20, que el validador de contenido no detectó la discrepancia y que las pruebas no cubrían ese caso. Entre las medidas adoptadas figura el despliegue escalonado de cada contenido. La lección para ti como analista es directa: un proceso automático que valida contra la misma suposición que lo hace fallar no ofrece control, y distribuir a todos los sistemas a la vez multiplica el impacto de un error.
- **Toyota, T-Connect (7 de octubre de 2022):** la empresa [comunicó](https://global.toyota/jp/newsroom/corporate/38095972.html) que una empresa contratada para desarrollar la web de usuarios había publicado por error parte del código fuente en GitHub en diciembre de 2017. El código contenía una clave de acceso a un servidor de datos con 296.019 direcciones de correo y números de cliente, y permaneció accesible hasta el 15 de septiembre de 2022. La clave se cambió el 17 de septiembre. El caso resume por qué las claves no se escriben en el código y por qué borrar un archivo no basta: hay que revocar el secreto.

El [contraste documental de casos reales](casos/casos-reales.md) propone preguntas sobre estas dos fuentes primarias. Al terminar, regresa a [Cierre de la asignatura](#cierre-de-la-asignatura).

## Cierre de la asignatura

### El recorrido completo

Llegados aquí, conviene mirar atrás. Los ocho temas forman un único método: cada uno añade una pregunta de control que sigue valiendo en los siguientes.

| Tema | Pregunta de control que aporta |
|---|---|
| 1 · Fundamentos y ciclo | ¿Qué decisión apoya este trabajo y qué pregunta responde? |
| 2 · Marco legal, ética y OPSEC | ¿Está permitido, es proporcionado y qué expone de quien investiga? |
| 3 · OSINT de personas y organizaciones | ¿Quién afirma qué, cuándo, y depende de otra fuente? |
| 4 · OSINT técnico | ¿Qué observó la fuente, en qué fecha, y es activo propio o de un proveedor? |
| 5 · Fuentes cerradas y dark web | ¿Qué permite la fuente y dónde termina el alcance? |
| 6 · Threat Intelligence y ATT&CK | ¿Es un indicador o un comportamiento, y qué evidencia sostiene la técnica? |
| 7 · Análisis e informes | ¿Qué explicaciones compiten, con qué confianza y para qué público? |
| 8 · Herramientas y automatización | ¿Qué regla aplicó el programa y puede otra persona reproducir el resultado? |

### Aplicación a un informe de inteligencia

En un informe individual, este tema se aplica al describir el flujo de trabajo: qué herramientas se usaron en cada fase y por qué, qué tareas se automatizaron con qué reglas, cómo se comprobaron los resultados y qué limitaciones introduce cada herramienta. Si no se automatiza nada, se justifica: con pocas fuentes, una hoja de cálculo bien documentada puede ser la opción más clara. Un script solo aporta valor si tiene una finalidad definida, entradas y salidas documentadas y una comprobación de su resultado.

Las [plantillas comunes](../../README.md#plantillas-comunes) de [requerimiento](../../plantillas/plantilla-requerimiento-inteligencia.md), [bitácora](../../plantillas/plantilla-bitacora-investigacion.md), [evaluación de fuentes](../../plantillas/plantilla-evaluacion-fuentes.md), [evaluación legal](../../plantillas/plantilla-evaluacion-licitud.md) e [informe](../../plantillas/plantilla-informe-inteligencia.md) recogen el resultado de todo el recorrido. Las actividades evaluables y las instrucciones de entrega pertenecen al repositorio del curso.

El [registro de práctica](casos/operacion-telar/registro-practica.md) reúne el seguimiento completo de Operación Telar. Tienes el vocabulario en [Definiciones](definiciones.md), el apoyo técnico en [Herramientas](herramientas.md) y los enlaces de consulta en [Recursos](recursos.md).

[Volver al índice de este tema](#organización-del-tema) · [Índice de la asignatura](../../README.md)
