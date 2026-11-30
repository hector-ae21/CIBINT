# Marea · Del registro a la técnica

**Cuándo hacerlo:** después de [Mapear comportamientos a ATT&CK](../../README.md#mapear-comportamientos-a-attck).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Relacionar cada evento interno de Garza con la táctica y la técnica de ATT&CK que lo describen, citando la evidencia y la página oficial. Después se revisan las asignaciones del boletín. Se utilizan [observaciones.csv](datos/observaciones.csv), [comportamientos-boletin.csv](datos/comportamientos-boletin.csv) y la web pública de [MITRE ATT&CK](https://attack.mitre.org/). Anota la versión que aparece en el pie de la web al consultarla.

## Ejemplo resuelto

| Evento | Comportamiento descrito | Táctica | Técnica | Evidencia | Grado |
|---|---|---|---|---|---|
| MAR-O03 | Un acceso directo lanza `powershell.exe` con `-enc` | Execution (TA0002) | T1059.001 · Command and Scripting Interpreter: PowerShell | Alerta del EDR con proceso padre e hijo | Observado en Garza |

La misma fila no incluye T1027 (*Obfuscated Files or Information*) aunque el comando esté codificado: el resumen no muestra el contenido ni permite saber si se ocultó algo más que la forma de pasarlo. Si el SOC aportara el comando decodificado, la decisión se revisaría.

## Trabajo

### 1. Mapeo de lo observado en Garza

| Evento | Comportamiento con tus palabras | Táctica | Técnica o subtécnica | Evidencia que la sostiene | Alternativa considerada y motivo de descarte |
|---|---|---|---|---|---|
| MAR-O01 | | | | | |
| MAR-O02 | | | | | |
| MAR-O03 | | | | | |
| MAR-O04 | | | | | |
| MAR-O05 | | | | | |
| MAR-O06 | | | | | |
| MAR-O07 | | | | | |
| MAR-O08 | | | | | |

Cuando un evento encaje en dos técnicas, decide si son dos comportamientos distintos o una sola acción descrita dos veces. MAR-O09, MAR-O10 y MAR-O11 no se mapean: explica en una línea por qué.

### 2. Revisión del boletín

Compara cada fila de [comportamientos-boletin.csv](datos/comportamientos-boletin.csv) con la descripción oficial de la técnica indicada:

| Comportamiento | Técnica del boletín | ¿Coincide con la descripción oficial? | Técnica que propondrías, si cambia | ¿Observado en Garza, solo reportado o inferido? |
|---|---|---|---|---|
| MAR-B01 | | | | |
| MAR-B06 | | | | |
| MAR-B08 | | | | |
| MAR-B11 | | | | |
| MAR-B12 | | | | |

### 3. Preguntas

1. MAR-B06 y MAR-B08 tienen la misma técnica en el boletín. Lee [T1539](https://attack.mitre.org/techniques/T1539/) y [T1550.004](https://attack.mitre.org/techniques/T1550/004/). ¿Qué diferencia hay entre robar una cookie y utilizarla? ¿Por qué importa para elegir la mitigación?
2. ¿Puede Garza observar MAR-B01? ¿Qué fuente del expediente permite inferirlo y con qué límite?
3. MAR-O08 terminó sin pago. ¿Se mapea igualmente la técnica? ¿Cómo lo expresarías para no exagerar el impacto?
4. MAR-O11 es una búsqueda sin resultados. ¿Permite afirmar que T1621 no se usó contra Garza? ¿Qué cobertura tiene esa búsqueda?

## Resultado

Incorpora al [registro](registro-practica.md) la tabla de mapeo con tres grados separados: **observado en Garza**, **solo reportado por el boletín** e **inferido**. Cada técnica debe tener su identificador, su nombre oficial en inglés y la evidencia. Una técnica sin evidencia no se añade para completar la cadena.

**Al terminar:** [continuar el Tema 6: ATT&CK Navigator: capas y comparación](../../README.md#attck-navigator-capas-y-comparación).
