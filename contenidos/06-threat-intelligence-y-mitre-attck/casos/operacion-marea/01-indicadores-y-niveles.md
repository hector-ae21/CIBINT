# Marea · Indicadores y niveles de inteligencia

**Cuándo hacerlo:** después de [Indicadores de compromiso](../../README.md#indicadores-de-compromiso).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Separar en el boletín lo que es dato técnico, comportamiento, campaña y valoración estratégica, y clasificar los indicadores por tipo y por el esfuerzo que exigiría al atacante sustituirlos. Se utilizan [indicadores.csv](datos/indicadores.csv), [comportamientos-boletin.csv](datos/comportamientos-boletin.csv) y el [registro de práctica](registro-practica.md). No se consulta ningún valor del expediente.

## Ejemplo resuelto

| Elemento | Nivel | Tipo de dato | Lugar en la pirámide del dolor | Motivo |
|---|---|---|---|---|
| MAR-I06, huella del comprimido | Técnico | Huella SHA-256 | Base: huella | El boletín indica que cambia en cada envío. Sirve para buscar ese archivo concreto, no para detectar el siguiente |

Fíjate en que el valor no se ha visitado ni enviado a ningún servicio: la clasificación depende del contexto que declara la fuente.

## Trabajo

### 1. Niveles

Clasifica cada fragmento como estratégico, operacional, táctico o técnico y explica qué destinatario lo utilizaría:

| Fragmento | Nivel | Destinatario | Decisión que apoyaría |
|---|---|---|---|
| La campaña Lodo se dirige a distribuidoras del sector sanitario y busca fraude en pagos | | | |
| Tres entidades afectadas entre el 17 y el 19 de noviembre de 2026 | | | |
| MAR-B04: el acceso directo lanza PowerShell con un comando codificado | | | |
| MAR-I03: dirección del servidor de control | | | |
| MAR-B08: uso de cookies robadas para entrar en el correo web sin MFA | | | |

### 2. Indicadores

Completa para los doce indicadores:

| Indicador | Tipo | Lugar en la pirámide | ¿Específico de la campaña o compartido? | Vigencia probable | Qué no permite concluir |
|---|---|---|---|---|---|
| MAR-I01 | | | | | |
| MAR-I02 | | | | | |
| MAR-I03 | | | | | |
| MAR-I04 | | | | | |
| MAR-I05 | | | | | |
| MAR-I06 | | | | | |
| MAR-I07 | | | | | |
| MAR-I08 | | | | | |
| MAR-I09 | | | | | |
| MAR-I10 | | | | | |
| MAR-I11 | | | | | |
| MAR-I12 | | | | | |

### 3. Preguntas

1. ¿Qué indicador obligaría al atacante a cambiar más cosas si se detecta? Justifícalo con la pirámide y con su primera observación.
2. ¿Por qué MAR-I04 y MAR-I05 aparecen en la lista aunque no pertenecen al atacante? ¿Qué contexto falta en el feed?
3. Recalcula con CyberChef o con `sha256sum` la huella de la cadena `MAR-muestra-ficticia-zip` y compárala con MAR-I06. ¿Qué demuestra esta comprobación y qué no demuestra?
4. Escribe dos ejemplos de indicador neutralizado a partir de MAR-I02 y MAR-I03 y explica por qué se conserva así en el registro.

## Resultado

Incorpora al [registro](registro-practica.md) la tabla de indicadores con su nivel, tipo y vigencia. Cada fila debe conservar el identificador MAR y la fuente; no se añaden valores nuevos ni se completan datos que el expediente no aporta.

**Al terminar:** [continuar el Tema 6: Fuentes de Threat Intelligence y su evaluación](../../README.md#fuentes-de-threat-intelligence-y-su-evaluación).
