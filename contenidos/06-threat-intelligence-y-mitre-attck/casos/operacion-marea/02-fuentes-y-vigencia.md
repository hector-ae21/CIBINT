# Marea · Fuentes, vigencia y acción

**Cuándo hacerlo:** después de [Fuentes de Threat Intelligence y su evaluación](../../README.md#fuentes-de-threat-intelligence-y-su-evaluación).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Valorar de dónde procede cada indicador y decidir qué hacer con él: bloquear, vigilar, buscar en registros pasados o descartar. Se utilizan [fuentes.csv](datos/fuentes.csv), [indicadores.csv](datos/indicadores.csv), [observaciones.csv](datos/observaciones.csv) y [inventario-software.csv](datos/inventario-software.csv).

## Ejemplo resuelto

| Indicador | Fuentes | ¿Independientes? | Observación en Garza | Acción propuesta | Caducidad o revisión |
|---|---|---|---|---|---|
| MAR-I12 | MAR-F02 | No aplica: una sola fuente | Ninguna en el expediente | Descartar para bloqueo; conservar como contexto histórico del actor | Sin observaciones desde abril de 2024 |

Una entrada antigua no es falsa: describe otra época. Bloquearla ahora apenas aporta protección y puede afectar a quien utilice actualmente esa dirección. Si en algún momento se reasigna, el bloqueo recaería sobre un tercero.

## Trabajo

### 1. Fuentes

| Fuente | Tipo | Origen de la información | Depende de | Etiqueta TLP y uso permitido | Fiabilidad de la fuente | Limitación |
|---|---|---|---|---|---|---|
| MAR-F01 | | | | | | |
| MAR-F02 | | | | | | |
| MAR-F03 | | | | | | |
| MAR-F04 | | | | | | |
| MAR-F05 | | | | | | |
| MAR-F06 | | | | | | |

### 2. Decisión por indicador

| Indicador | ¿Aparece en registros de Garza? | Riesgo de falso positivo o daño colateral | Acción | Responsable propuesto | Revisión o caducidad |
|---|---|---|---|---|---|
| MAR-I01 | | | | | |
| MAR-I02 | | | | | |
| MAR-I03 | | | | | |
| MAR-I04 | | | | | |
| MAR-I05 | | | | | |
| MAR-I08 | | | | | |
| MAR-I09 | | | | | |
| MAR-I11 | | | | | |

### 3. Preguntas

1. MAR-I03 figura en el boletín y en el feed. ¿Cuenta como dos confirmaciones? ¿Qué dato necesitarías para saberlo?
2. Compara MAR-I09 con [inventario-software.csv](datos/inventario-software.csv) y con MAR-O09. ¿Qué ocurre si se bloquea esa huella? ¿Queda descartado cualquier uso indebido de esa herramienta en EQ-07?
3. MAR-O10 describe tráfico habitual hacia MAR-I04. Propón una forma de vigilancia que no consista en bloquear la dirección.
4. ¿Por qué MAR-I05 exige una acción más precisa que el bloqueo del dominio completo?
5. ¿Qué parte de MAR-F03 puede resumirse a la dirección y qué parte no puede adjuntarse por su etiqueta?

## Resultado

Conserva en el [registro](registro-practica.md) la decisión de cada indicador con su motivo, su responsable y la fecha en la que debe revisarse. Un indicador sin observación en Garza puede seguir siendo útil para vigilancia; una coincidencia con software aprobado necesita contexto antes de convertirse en alerta.

**Al terminar:** [continuar el Tema 6: Tácticas, técnicas y procedimientos](../../README.md#tácticas-técnicas-y-procedimientos).
