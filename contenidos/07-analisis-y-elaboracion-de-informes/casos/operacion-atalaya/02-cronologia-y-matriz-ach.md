# Atalaya · Cronología y matriz ACH

**Cuándo hacerlo:** después de [Técnicas de análisis estructurado](../../README.md#técnicas-de-análisis-estructurado).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Ordenar los hechos y comparar las cinco hipótesis de [hipotesis.csv](datos/hipotesis.csv) con la evidencia del expediente. Se utilizan [cronologia.csv](datos/cronologia.csv), [documentos.csv](datos/documentos.csv), [descargas.csv](datos/descargas.csv) y [evidencias.csv](datos/evidencias.csv). La [ficha de la hoja de cálculo](../../herramientas.md#hoja-de-cálculo-la-matriz-ach) explica cómo montar la matriz.

## Parte 1 · Cronología

1. Comprueba que todos los hitos están en UTC y marca los que solo tienen precisión de día.
2. Sitúa en la cronología la fecha de versión de cada grupo de documentos (pliegos, planos, informes técnicos), la baja de J-17 y la brecha de Obras Lera.
3. Señala qué hitos son imposibles o difíciles de explicar con alguna de las hipótesis. Por ejemplo: ¿pudo un documento fechado el 6 de noviembre de 2026 formar parte de una brecha comunicada en mayo de 2024?
4. Compara la fecha de la marca de agua de las capturas con las descargas de ATA-L01 y ATA-L02. ¿Qué serie de descargas generó las copias publicadas?

## Ejemplo resuelto

| Evidencia | H1 | H2 | H3 | H4 | H5 | ¿Diagnóstica? |
|---|---|---|---|---|---|---|
| ATA-E01 Reivindicación con 12 documentos | C | C | C | C | C | No: todas las hipótesis la explican |

Una evidencia que todas las hipótesis explican se conserva en el contexto, pero no ayuda a elegir.

## Parte 2 · Matriz

Construye la matriz con las 18 evidencias. Recórrela por filas, no por columnas.

| Evidencia | Credibilidad | H1 | H2 | H3 | H4 | H5 | ¿Diagnóstica? | Nota |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

Después:

1. Señala las evidencias diagnósticas y explica entre qué hipótesis discrimina cada una.
2. Ordena las hipótesis por evidencia inconsistente de credibilidad alta o media. ¿Qué hipótesis quedan?
3. ATA-E12 apoya ATA-H3 para cinco documentos. ¿Por qué eso no basta para mantener ATA-H3 como explicación de toda la publicación?
4. ¿Qué evidencias distinguen ATA-H1 de ATA-H5? ¿De qué dato depende esa distinción?
5. ¿Qué papel tienen ATA-L17 y ATA-L18 en la valoración del volumen y en las medidas que conviene proponer?
6. Oculta las filas no diagnósticas. ¿Cambia la ordenación?

## Resultado

Conserva la cronología y la matriz en el [registro](registro-practica.md#cronología-y-matriz-ach). La conclusión de esta práctica es provisional: se somete a prueba en la siguiente.

**Al terminar:** [continuar el Tema 7: Sesgos cognitivos y contramedidas](../../README.md#sesgos-cognitivos-y-contramedidas).
