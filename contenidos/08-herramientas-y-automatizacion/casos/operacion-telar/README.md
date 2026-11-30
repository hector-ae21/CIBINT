# Operación Telar · Enunciado

[Volver al Tema 8](../../README.md)

Caso ficticio para trabajar la elección de herramientas, la automatización y la correlación de datos. **Sauce Energía, el feed Garbí, el CERT-Energía, las alertas, los equipos y todos los indicadores son datos de prueba.** Los dominios `.example` y las direcciones de los intervalos `192.0.2.0/24`, `198.51.100.0/24` y `203.0.113.0/24` están reservados para documentación y no se consultan en ningún servicio.

## Situación

El 25 de noviembre de 2026 varios empleados de Sauce Energía reciben correos con supuestas facturas. Esa tarde, el CERT sectorial publica un informe `TLP:AMBER` sobre una campaña contra empresas del sector. A primera hora del 26 de noviembre, un feed comunitario incorpora indicadores de la misma campaña, algunos copiados del informe. El 27 de noviembre, el centro de operaciones de seguridad (SOC) exporta un resumen de alertas de la pasarela de correo, el proxy, el EDR y el cortafuegos.

El equipo de ciberinteligencia, de dos personas, ha cruzado hasta ahora estos datos a mano en una hoja de cálculo. Y el recuento no cuadra: el feed repite valores, el informe los escribe neutralizados y algunas alertas apuntan a servicios que usa media Internet. Además, una propuesta de bloquear en el cortafuegos todo lo que llega del feed está pendiente de aprobación.

## Requerimiento

| Elemento | Encargo |
|---|---|
| Destinatario | Responsable del SOC y responsable de sistemas de Sauce Energía |
| Decisión | Qué indicadores revisar primero en los equipos afectados y si se aprueba el bloqueo automático del feed |
| Preguntas | ¿Qué indicadores únicos hay y de qué fuentes independientes proceden? ¿Qué alertas coinciden dentro de una ventana razonable? ¿Qué coincidencias son probablemente falsos positivos o restos antiguos? ¿Qué flujo permitiría repetir este trabajo cada día con garantías? |
| Objeto | Archivos de `datos/` sobre `sauce.example` |
| Corte | 27 de noviembre de 2026, 12:00 UTC |
| Producto | Registro del caso, salida del script revisada y propuesta de flujo de trabajo de hasta 400 palabras |
| Alcance | Análisis local de los archivos del caso y ejecución del script incluido |
| Exclusiones | Consultar los indicadores en servicios externos, abrir las URL, crear cuentas o claves de API, enviar los datos del informe `TLP:AMBER` a asistentes de IA o a servicios de terceros |

## Materiales

| Archivo | Contenido |
|---|---|
| [fuentes.csv](datos/fuentes.csv) | Fichas TEL-F01 a TEL-F04, acceso, condiciones y limitaciones |
| [feed-comunitario.csv](datos/feed-comunitario.csv) | Registros TEL-FC01 a TEL-FC09 del feed Garbí |
| [informe-sectorial.json](datos/informe-sectorial.json) | Informe `TLP:AMBER` del CERT-Energía con indicadores TEL-IS01 a TEL-IS05 neutralizados |
| [alertas-internas.csv](datos/alertas-internas.csv) | Alertas TEL-A01 a TEL-A10 del SOC |
| [contexto-infraestructura.csv](datos/contexto-infraestructura.csv) | Lista de contexto TEL-X01 a TEL-X03 |
| [Diccionario de datos](datos/README.md) | Campos, unidades y límites de interpretación |
| [correlacionar.mjs](correlacionar.mjs) | Script local de normalización, deduplicación y correlación |
| [Registro de práctica](registro-practica.md) | Trabajo que se conserva entre ejercicios |
| [SHA-256](SHA256SUMS.txt) y [MD5](MD5SUMS.txt) | Dos huellas de la misma versión de los archivos del caso |

## Condiciones de uso

El informe TEL-F02 está marcado como `TLP:AMBER`: dentro del supuesto solo puede compartirse en Sauce y con proveedores que necesiten conocerlo. La publicación de este expediente es posible porque todos sus datos son ficticios; no representa un permiso para publicar informes reales con esa etiqueta.

El script es material de prácticas. Ten presente que sus estados automáticos ordenan la revisión: no confirman compromisos ni autorizan bloqueos.

## Recorrido de prácticas

El orden de lectura lo marca el tema. Cada práctica se abre después de su explicación y devuelve al siguiente apartado principal.

| Orden | Práctica | Punto de apertura |
|---|---|---|
| 1 | [Herramientas por fase](01-herramientas-por-fase.md) | [Herramientas por fase del ciclo](../../README.md#herramientas-por-fase-del-ciclo-de-inteligencia) |
| 2 | [Normalización y deduplicación](02-normalizacion-y-deduplicacion.md) | [Normalización, deduplicación y neutralización](../../README.md#normalización-deduplicación-y-neutralización) |
| 3 | [Correlación y falsos positivos](03-correlacion-y-falsos-positivos.md) | [Correlación de datos y falsos positivos](../../README.md#correlación-de-datos-y-falsos-positivos) |
| 4 | [Automatización y registro](04-automatizacion-y-registro.md) | [Reproducibilidad, registro de ejecución e integridad](../../README.md#reproducibilidad-registro-de-ejecución-e-integridad) |
| 5 | [Flujo de trabajo propio](05-flujo-de-trabajo-propio.md) | [Construcción de un flujo de trabajo propio](../../README.md#construcción-de-un-flujo-de-trabajo-propio) |

## Verificación del paquete

Con Node.js instalado, desde esta carpeta:

```powershell
node correlacionar.mjs --verificar
node correlacionar.mjs
```

No se instalan paquetes ni se realizan conexiones. La primera orden comprueba formatos, identificadores, que todos los valores pertenecen a dominios e intervalos de documentación y las huellas de los archivos. La segunda escribe `salida/correlacion.csv` y `salida/registro-ejecucion.json`; la carpeta `salida/` no forma parte del paquete ni de sus huellas.

Las huellas detectan cambios frente a una referencia conservada; no prueban que el relato sea auténtico. Para mantener el material, después de revisar cambios, se regeneran con `node correlacionar.mjs --generar-huellas` y se vuelve a ejecutar la comprobación.

[Volver al Tema 8](../../README.md) · [Definiciones](../../definiciones.md)
