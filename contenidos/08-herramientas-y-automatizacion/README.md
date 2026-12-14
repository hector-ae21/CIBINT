# Herramientas y automatización del analista

[Índice de la asignatura](../../README.md) · [Definiciones de este tema](definiciones.md)

## Organización del tema

Esta página contiene la explicación principal. Los cinco ejercicios de **Operación Telar** se abren en los puntos indicados y se resuelven en archivos separados. Cada ejercicio incluye un enlace para regresar al apartado siguiente. El [catálogo de herramientas](herramientas.md) y las [referencias](recursos.md) amplían las explicaciones; no es necesario recorrerlos completos para continuar la lectura.

El tema está pensado para una sesión de unas **2 horas**: unos 55 minutos de explicación y unos 65 para las cinco prácticas, de 12 a 15 minutos cada una.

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

En el [Tema 6](../06-threat-intelligence-y-mitre-attck/README.md) se separaron indicadores y comportamientos; en el [Tema 7](../07-analisis-y-elaboracion-de-informes/README.md), hipótesis, confianza e informe. Este tema trata de cómo llegan los datos a esa mesa de trabajo y qué parte del recorrido puede hacer un programa por ti.

Un equipo pequeño recibe en una jornada un feed comunitario, un informe sectorial y las alertas de su centro de operaciones. Los tres hablan de dominios, direcciones y archivos; algunos valores están escritos de forma distinta, otros se repiten y algunos pertenecen a servicios que usa media Internet. Copiar y pegar funciona con diez filas; con mil, aparecen errores que nadie ve. El objetivo del tema es **elegir herramientas según la fase y la pregunta, automatizar lo repetitivo con reglas explícitas y conservar el registro necesario para revisar cada resultado**. La automatización ordena el trabajo; no decide qué significa una coincidencia ni sustituye la autorización.

El caso [Operación Telar](casos/operacion-telar/README.md#situación) plantea ese escenario en **Sauce Energía**, una entidad ficticia. Todos los indicadores usan dominios `.example` e intervalos de direcciones reservados para documentación ([RFC 2606](https://www.rfc-editor.org/rfc/rfc2606) y [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737)). No los consultes en servicios externos.

## Herramientas por fase del ciclo de inteligencia

El ciclo del Tema 1 ofrece un criterio para elegir: cada fase tiene su propia pregunta y necesita herramientas distintas. Desconfía de una plataforma que promete cubrir todo el ciclo: suele hacer bien una o dos fases.

![Herramientas y automatización en el ciclo de inteligencia](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/08-herramientas-en-el-ciclo.puml)

| Fase | Pregunta de la fase | Herramientas ya vistas o nuevas | Qué no resuelve la herramienta |
|---|---|---|---|
| Planificación y dirección | ¿Qué necesita saber el destinatario y con qué límites? | Plantilla de requerimiento, evaluación de licitud, git | Que el encargo esté autorizado o tenga sentido |
| Obtención | ¿Qué fuentes permitidas responden a cada pregunta? | Buscadores (Tema 3), RDAP, crt.sh, Shodan y Censys (Tema 4), HIBP (Tema 5), feeds como abuse.ch u OTX | La calidad de lo que devuelve la fuente ni el permiso para conservarlo |
| Procesamiento | ¿Cómo dejar los datos comparables? | Hoja de cálculo, CyberChef, jq, Python, Node, PowerShell | Qué unidad de recuento es la correcta |
| Análisis | ¿Qué significan los datos y qué explicaciones compiten? | Maltego, ATT&CK Navigator, MISP, OpenCTI, matrices del Tema 7 | La interpretación ni la confianza |
| Difusión | ¿Qué recibe cada destinatario y por qué canal? | Plantilla de informe, Markdown, exportaciones STIX o MISP con su TLP | Qué puede compartirse con cada destinatario |
| Retroalimentación | ¿Sirvió el producto? | Registro de peticiones, *issues*, historial de git | Que alguien lea y conteste |

En la mayoría de encargos basta una herramienta principal por fase y otra para contrastar. Antes de incorporar una, hazte cinco preguntas:

1. **¿Qué pregunta responde?** Si no sabes decirlo, todavía no la necesitas.
2. **¿Qué datos envía y a quién?** Una consulta a un servicio externo revela qué se investiga.
3. **¿Contacta con el objetivo?** Leer un índice existente no es lo mismo que pedir un escaneo nuevo (Tema 4).
4. **¿Qué condiciones de uso tiene?** Licencia, límites de consulta, uso comercial o redistribución.
5. **¿Cómo se comprueba su resultado?** Una salida que no puede contrastarse no debería alimentar una decisión.

**Práctica 1:** [Telar · Herramientas por fase](casos/operacion-telar/01-herramientas-por-fase.md). Al terminar, regresa a [Qué conviene automatizar](#qué-conviene-automatizar).

## Qué conviene automatizar

Automatizar compensa cuando la tarea es frecuente, la regla puede escribirse sin ambigüedad y es fácil equivocarse al repetirla a mano. No compensa cuando cada caso exige criterio o cuando todavía no entiendes la regla: automatizar algo que no entiendes solo produce errores más rápido.

| Tarea | ¿Automatizable? | Motivo |
|---|---|---|
| Quitar espacios, unificar mayúsculas y restaurar indicadores neutralizados | Sí | La regla es exacta |
| Detectar valores repetidos | Sí, con clave documentada | La clave decide qué es «lo mismo» |
| Comparar indicadores con alertas internas en un intervalo de tiempo | Sí, como propuesta | El programa encuentra coincidencias; no decide si hubo compromiso |
| Decidir si dos fuentes son independientes | Parcialmente | El programa solo ve lo que la fuente declara sobre su origen |
| Asignar una técnica de ATT&CK, elegir la hipótesis o fijar la confianza | No | Es el núcleo del análisis (Temas 6 y 7) |
| Bloquear en producción todo lo que llega en un feed | No sin revisión | Un error se propaga a todos los sistemas a la vez |

La regla para recordar: **el programa prepara, la persona decide**. Por eso en el caso la columna se llama `estado_automatico` y su registro avisa de que ordena la revisión, no la sustituye.

## Normalización, deduplicación y neutralización

**Normalizar** es llevar cada valor a una **forma canónica**, una única forma de escribirlo. Los fallos de esta fase no avisan: dos filas con el mismo dominio no coinciden por una mayúscula o un espacio, y el recuento sale inflado.

| Problema en la entrada | Ejemplo | Regla de normalización |
|---|---|---|
| Mayúsculas y espacios | `Factura-Sauce.EXAMPLE␠` | Recortar y pasar a minúsculas dominios y hosts |
| Indicador neutralizado | `factura-sauce[.]example`, `hxxp://` | Restaurar la forma original solo en memoria para comparar |
| Huella en mayúsculas | `6D65…C094` | Pasar a minúsculas los valores hexadecimales |
| Punto final de un nombre DNS | `sauce.example.` | Quitar el punto final |
| Formato imposible | `203.0.113.300` | No corregir por intuición: apartar con su motivo |

Las fechas se convierten a UTC y formato ISO 8601 antes de comparar; una hora local sin zona se registra como limitación.

**Deduplicar** exige decidir antes qué es «lo mismo», y escribirlo como una **clave**. En el caso hay dos: `tipo + valor normalizado + fuente` dentro de una fuente, y `tipo + valor normalizado` entre fuentes, conservando qué fuentes mencionan cada valor. Agrupar no es sumar confirmaciones: si el feed declara que copia el informe sectorial, no son dos observaciones independientes (Tema 5).

**Neutralizar** (*defang*) un indicador es escribirlo de forma que no pueda abrirse por accidente. Se aplica en informes, tickets y repositorios; las herramientas lo restauran (*refang*) solo en memoria, para comparar:

```text
Entrada del informe:   hxxp://203.0.113[.]45/descarga/factura.zip
Forma canónica:        http://203.0.113.45/descarga/factura.zip   (solo para comparar)
Salida del programa:   hxxp://203[.]0[.]113[.]45/descarga/factura.zip
```

Puedes comprobar el efecto de normalizar con PowerShell sobre los archivos del caso:

```powershell
# Desde la carpeta casos/operacion-telar
Import-Csv datos/feed-comunitario.csv | Group-Object valor | Select-Object Count, Name
Import-Csv datos/feed-comunitario.csv | ForEach-Object { $_.valor.Trim().ToLower() } | Group-Object | Select-Object Count, Name
```

**Práctica 2:** [Telar · Normalización y deduplicación](casos/operacion-telar/02-normalizacion-y-deduplicacion.md). Al terminar, regresa a [Correlación de datos y falsos positivos](#correlación-de-datos-y-falsos-positivos).

## Correlación de datos y falsos positivos

| Forma de relacionar | Ejemplo | Riesgo |
|---|---|---|
| Por valor | El mismo dominio en el informe y en una alerta de correo | Un dominio legítimo también coincide |
| Por elemento derivado | La IP de un feed es el host de una URL vista en el proxy | Depende de cómo se extrae el host |
| Por ventana temporal | La alerta ocurre mientras el indicador estaba activo, con un margen | El margen es una decisión que cambia el resultado |

La **ventana temporal** pregunta si la alerta ocurrió cuando el indicador estaba en uso. En Telar, una alerta entra en la ventana si cae entre la primera observación menos el margen y la última más el margen. Con 24 horas, una alerta de dos días después queda fuera; con 48, entra. Ningún valor es «el correcto»: se elige según lo que suele durar ese tipo de indicador y se anota en el registro.

**Correlación no es causa.** Una coincidencia demuestra que **el mismo valor aparece en ambos registros**, no que el equipo esté comprometido ni que el actor haya actuado en Sauce. Como se vio en los [indicadores de compromiso del Tema 6](../06-threat-intelligence-y-mitre-attck/README.md#indicadores-de-compromiso), direcciones y dominios cambian con facilidad y una coincidencia sobre ellos envejece rápido.

![Revisar una coincidencia automática](https://www.plantuml.com/plantuml/proxy?cache=no&fmt=svg&src=https://raw.githubusercontent.com/hector-ae21/CIBINT/main/diagramas/08-revision-de-coincidencias.puml)

Un **falso positivo** marca como malicioso algo que no lo es. Los motivos habituales son tres: **infraestructura compartida** (CDN, alojamientos compartidos, nubes), **servicios legítimos** que un atacante usó, e **indicadores caducados**. El proyecto MISP mantiene las [*warninglists*](https://github.com/MISP/misp-warninglists) con valores que suelen producir falsos positivos; en Telar, la lista de contexto cumple esa función, con fecha de revisión y motivo por fila.

**La regla también puede fallar.** «Todo lo que termine en `sauce.example` es nuestro» marca como propio `factura-sauce.example`, justo el dominio de la campaña. El error no da un falso positivo, sino algo peor: **oculta un indicador relevante**. La regla correcta exige el valor exacto o que termine en `.sauce.example`. El script del caso permite reproducir ambas reglas.

**Práctica 3:** [Telar · Correlación y falsos positivos](casos/operacion-telar/03-correlacion-y-falsos-positivos.md). Al terminar, regresa a [APIs, claves y límites de uso](#apis-claves-y-límites-de-uso).

## APIs, claves y límites de uso

Muchas fuentes que ya conoces ofrecen una **API**, que permite a tu programa hacer la consulta. Antes de escribir la primera línea, conviene conocer:

| Aspecto | Qué hay que conocer | Error típico |
|---|---|---|
| Autenticación | A qué cuenta pertenece la clave y qué permisos tiene | Usar la clave personal para un encargo de la organización |
| Límites de uso | Peticiones por minuto y por día; uso comercial | Tomar el rechazo por límite como «sin resultados» |
| Paginación | Cómo pedir la página siguiente | Analizar solo la primera página |
| Códigos de respuesta | «No encontrado», «no autorizado», «límite superado», error del servidor | Registrar un 401 o un 429 como ausencia del indicador |
| Datos enviados | Qué valor sale hacia el proveedor | Consultar indicadores de un incidente confidencial en un servicio público |

Por ejemplo, la [API pública de VirusTotal](https://docs.virustotal.com/reference/public-vs-premium-api) admite 500 consultas al día y 4 por minuto, sin uso comercial. Un script que lanza cien seguidas obtendrá rechazos desde la quinta; si no distingue el código de respuesta, parecerán indicadores «limpios». Por eso un programa debe distinguir tres estados: **coincidencia**, **sin coincidencia en una consulta válida** y **consulta no completada**, con su motivo.

Una **clave de API** es un secreto, como una contraseña para tu programa. Se guarda fuera del código, en una **variable de entorno** o en un gestor de secretos, y nunca se sube al repositorio:

```powershell
# PowerShell 7: se define en la sesión, no en el script ni en un archivo versionado
$env:TELAR_CLAVE_API = Read-Host -Prompt 'Clave' -MaskInput
```

```js
const clave = process.env.TELAR_CLAVE_API;
if (!clave) throw new Error('Falta TELAR_CLAVE_API: no se realizan consultas');
```

Un archivo `.env` local se añade a `.gitignore` antes del primer *commit*. Una clave publicada por error se **revoca**: borrarla en un *commit* posterior no la elimina del historial. La [guía de OWASP sobre gestión de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) amplía el tema.

## Reproducibilidad, registro de ejecución e integridad

Un resultado es **reproducible** si otra persona, con las mismas entradas, el mismo programa y los mismos parámetros, obtiene lo mismo. Para eso se conservan cuatro cosas:

| Elemento | Cómo se conserva en Telar |
|---|---|
| Entradas exactas | Huella SHA-256 de cada archivo de `datos/` en el registro de ejecución |
| Programa y versión | Nombre y versión del script y versión de Node |
| Parámetros | Ventana, caducidad, corte y regla de sufijo |
| Salida | Huella SHA-256 de `salida/correlacion.csv` |

El registro de ejecución dice **qué** hizo el programa; la bitácora del analista (Tema 2), **por qué** se ejecutó y qué se decidió después.

Un proceso es **idempotente** si ejecutarlo dos veces con las mismas entradas deja el mismo resultado que una vez. En Telar, la salida CSV no depende de la hora: dos ejecuciones producen la misma huella, mientras que el registro JSON cambia porque anota cuándo se ejecutó. Importa porque un script programado que añade filas en cada ejecución acaba duplicando indicadores sin que nadie lo note. Antes de programar una tarea con el Programador de tareas o `cron`, comprueba que es idempotente, que registra cada ejecución y que distingue errores de resultados vacíos: una tarea que falla en silencio transmite una falsa sensación de vigilancia.

Las huellas SHA-256 y MD5 del caso detectan que una entrada ha cambiado, pero no prueban que los datos sean verdaderos. MD5 se conserva solo como comprobación complementaria.

**Práctica 4:** [Telar · Automatización y registro](casos/operacion-telar/04-automatizacion-y-registro.md). Al terminar, regresa a [Formatos de intercambio: CSV, JSON, STIX y MISP](#formatos-de-intercambio-csv-json-stix-y-misp).

## Formatos de intercambio: CSV, JSON, STIX y MISP

| Formato | Para qué sirve | Limitación |
|---|---|---|
| **CSV** ([RFC 4180](https://www.rfc-editor.org/rfc/rfc4180)) | Tablas simples entre herramientas y hojas de cálculo | Comillas, comas internas y codificación causan errores; no expresa relaciones |
| **JSON** ([RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)) | Respuestas de API y estructuras anidadas | Cada fuente usa sus propios nombres de campo |
| **STIX 2.1** | Intercambio estandarizado de inteligencia: indicador, malware, campaña, actor, técnica y sus relaciones | Exige rigor en identificadores, fechas y patrones |
| **Formato MISP** | Eventos y atributos compartidos entre instancias MISP, con etiquetas y niveles de distribución | Pensado para el ecosistema MISP |

**STIX** es un estándar de OASIS. Un indicador STIX incluye un patrón, fechas de validez y, si se desea, relaciones con otros objetos:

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

`valid_from` y `valid_until` obligan a pensar en la vigencia, la misma idea que la ventana temporal. ATT&CK publica sus datos en STIX 2.1. El formato no sustituye la etiqueta de difusión: en Telar, el informe sectorial es `TLP:AMBER` y sus indicadores no salen de la organización; el caso se publica porque sus datos son ficticios.

## IA generativa dentro del flujo

Un asistente de IA puede ayudarte a escribir una expresión regular o entender un error, pero introduce riesgos que no tienen las herramientas deterministas:

| Riesgo | Cómo aparece | Medida |
|---|---|---|
| Invención | Una técnica, una CVE o una referencia que no existe | Comprobar cada dato en su fuente primaria; nunca citar la respuesta como fuente |
| Fuga de datos | Pegar indicadores de un incidente o un informe `TLP:AMBER` en un servicio externo | Usar solo datos ficticios o autorizados para ese servicio |
| Resultado no reproducible | La misma pregunta produce respuestas distintas | Usar la IA para proponer código, y ejecutar y conservar ese código |
| Sesgo de autoridad | Aceptar una explicación porque está bien redactada | Aplicar también a la respuesta la revisión de sesgos del Tema 7 |

La forma más segura de usarla es **fuera de la cadena de datos**: ayuda a escribir o revisar el programa, y el programa revisado procesa los datos. Cada uso se registra según el régimen de la actividad. Para un contexto más amplio, consulta las [directrices del NCSC](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) y el [marco de riesgos de IA del NIST](https://www.nist.gov/itl/ai-risk-management-framework).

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
| Mantenimiento | Quién actualiza listas, parámetros y dependencias, y cada cuánto |

No necesitas una plataforma: una carpeta versionada con git, datos originales separados de los procesados, un script sin dependencias externas y una bitácora forman un flujo completo y fácil de explicar en una defensa.

**Práctica 5:** [Telar · Flujo de trabajo propio](casos/operacion-telar/05-flujo-de-trabajo-propio.md). Al terminar, regresa a [Medir una muestra: qué apartados usan los informes profesionales](#medir-una-muestra-qué-apartados-usan-los-informes-profesionales).

## Medir una muestra: qué apartados usan los informes profesionales

«Los informes profesionales siempre incluyen indicadores.» «Casi ninguno atribuye.» Comprobar afirmaciones así reúne todo lo visto en el tema: una pregunta concreta, una regla escrita para obtener los datos, un formato normalizado, un script que cuenta sin equivocarse y un registro que permite repetirlo. En el [Tema 7](../07-analisis-y-elaboracion-de-informes/README.md#qué-incluyen-los-informes-profesionales) están los resultados de una muestra de **37 informes públicos** publicados entre julio y diciembre de 2026; aquí, cómo está construida. Todo está en la carpeta [muestra-informes](muestra-informes/README.md).

| Pieza | En la muestra | Principio del tema |
|---|---|---|
| Pregunta | ¿Con qué frecuencia aparece cada apartado en un informe profesional publicado? | Herramientas elegidas por la pregunta |
| Regla de selección | Los informes más recientes de cada productor sobre una amenaza concreta, con las exclusiones anotadas | Decisiones explícitas y revisables |
| Libro de códigos | 17 apartados, con la regla para codificar `1` o `0` y los casos dudosos resueltos por escrito | Normalizar: escribir lo mismo de la misma manera |
| Datos | Un CSV con una fila por informe, enlace, fecha y una nota que justifica la atribución | Formato abierto, legible por personas y programas |
| Script | `estadisticas.mjs`, sin dependencias: comprueba el CSV y calcula porcentajes e intervalos | Automatizar lo repetitivo, con regla explícita |
| Límites | Tamaño, productores, periodo y lectura de una sola persona, documentados | Reproducibilidad y registro |

El reparto es el de Telar: **codificar es trabajo humano**, porque decidir si un informe explica las evidencias de su atribución exige criterio; **contar es trabajo del programa**. Antes de contar, el script se detiene si encuentra identificadores repetidos, fechas mal escritas, enlaces sin `http`, códigos distintos de `0` o `1`, o un informe que explica las evidencias de una atribución (`S12 = 1`) sin atribuir (`S10 = 0`). Esta última es una **regla de coherencia entre columnas**, el tipo de control que un script hace mejor que una persona.

```bash
cd contenidos/08-herramientas-y-automatizacion/muestra-informes
node estadisticas.mjs --verificar
node estadisticas.mjs --atribucion
```

Cada porcentaje va con su **intervalo de confianza del 95 %** (método de Wilson): con 37 informes, un 70 % puede corresponder a un valor real entre el 54 % y el 83 %. No es la confianza de una valoración del Tema 7: aquí se mide la precisión de un recuento; allí, la solidez de un juicio. Las dos comparten algo: un número sin su margen promete más de lo que sabe.

Para practicar, añade cinco informes de un productor que no esté en la muestra, como el CCN-CERT, con las mismas reglas, ejecuta `--verificar` y compara los porcentajes. El [README de la muestra](muestra-informes/README.md) explica el procedimiento.

## Casos de referencia

- **CrowdStrike, Channel File 291 (19 de julio de 2024).** Una actualización de contenido distribuida automáticamente a los sensores Falcon para Windows bloqueó los equipos que la recibieron. Según el [análisis de causa raíz del 6 de agosto de 2024](https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf), una plantilla esperaba 21 campos y el sensor proporcionaba 20, y el validador no lo detectó. La lección: un control que valida contra la misma suposición que lo hace fallar no controla nada, y distribuir a todos los sistemas a la vez multiplica el error.
- **Toyota, T-Connect (7 de octubre de 2022).** La empresa [comunicó](https://global.toyota/jp/newsroom/corporate/38095972.html) que un contratista había publicado en GitHub en diciembre de 2017 parte del código fuente, con una clave de acceso a un servidor con 296.019 direcciones de correo y números de cliente. Estuvo accesible hasta el 15 de septiembre de 2022 y la clave se cambió el 17. Resume por qué las claves no van en el código y por qué hay que revocarlas.

El [contraste documental de casos reales](casos/casos-reales.md) propone preguntas sobre estas dos fuentes. Al terminar, regresa a [Cierre de la asignatura](#cierre-de-la-asignatura).

## Cierre de la asignatura

Los ocho temas forman un único método: cada uno añade una pregunta de control que sigue valiendo en los siguientes.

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

En un informe, este tema se aplica al describir el flujo de trabajo: qué herramientas se usaron en cada fase y por qué, qué se automatizó y con qué reglas, cómo se comprobaron los resultados y qué limitaciones introduce cada herramienta. Si no se automatiza nada, se justifica: con pocas fuentes, una hoja de cálculo bien documentada puede ser la opción más clara.

Las [plantillas comunes](../../README.md#plantillas-comunes) de [requerimiento](../../plantillas/plantilla-requerimiento-inteligencia.md), [bitácora](../../plantillas/plantilla-bitacora-investigacion.md), [evaluación de fuentes](../../plantillas/plantilla-evaluacion-fuentes.md), [evaluación legal](../../plantillas/plantilla-evaluacion-licitud.md) e [informe](../../plantillas/plantilla-informe-inteligencia.md) recogen el resultado de todo el recorrido. Las actividades evaluables y las instrucciones de entrega pertenecen al repositorio del curso.

El [registro de práctica](casos/operacion-telar/registro-practica.md) reúne el seguimiento completo de Operación Telar. Tienes el vocabulario en [Definiciones](definiciones.md), el apoyo técnico en [Herramientas](herramientas.md) y los enlaces de consulta en [Recursos](recursos.md).

[Volver al índice de este tema](#organización-del-tema) · [Índice de la asignatura](../../README.md)
