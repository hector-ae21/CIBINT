# Telar · Normalización y deduplicación

**Cuándo hacerlo:** después de [Normalización, deduplicación y neutralización](../../README.md#normalización-deduplicación-y-neutralización).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Contar a mano los indicadores únicos del feed y del informe, con una clave explícita, y comparar tu resultado con el del script. Hacerlo primero a mano te permite entender qué hace el programa y detectar si se equivoca. Se utilizan [feed-comunitario.csv](datos/feed-comunitario.csv), [informe-sectorial.json](datos/informe-sectorial.json) y el [diccionario](datos/README.md).

## Ejemplo resuelto

| Registro | Valor tal como llega | Forma canónica | Motivo |
|---|---|---|---|
| TEL-FC01 | `Factura-Sauce.EXAMPLE␠` | `factura-sauce.example` | Recorte del espacio final y minúsculas |
| TEL-IS01 | `factura-sauce[.]example` | `factura-sauce.example` | Restauración de `[.]` solo para comparar |

Con la clave `tipo + valor normalizado + fuente`, TEL-FC01 y TEL-FC02 son un único registro del feed. Con la clave `tipo + valor normalizado`, ese registro y TEL-IS01 forman un único indicador mencionado por dos fuentes.

## Trabajo manual

1. Cuenta los registros de indicadores de las dos fuentes. Indica la unidad.
2. Completa la normalización de los registros restantes:

| Registro | Tipo | Valor tal como llega | Forma canónica | Regla aplicada o motivo de descarte |
|---|---|---|---|---|
| | | | | |

3. Identifica los duplicados dentro de cada fuente y el registro al que repiten.
4. Agrupa entre fuentes y cuenta los indicadores únicos. ¿Cuántos aparecen en dos fuentes?
5. Para cada indicador presente en dos fuentes, lee el campo `origen`. ¿Cuántas fuentes independientes lo sostienen?
6. ¿Qué haces con TEL-FC08? Explica por qué no se corrige a `203.0.113.30` ni a otro valor parecido.

## Contraste con el script

Desde esta carpeta:

```powershell
node correlacionar.mjs
```

Compara tus resultados con los recuentos que muestra el programa y con las columnas `fuentes`, `fuentes_independientes` y `registros` de `salida/correlacion.csv`. Si hay diferencias, localiza si proceden de tu clave, de una regla de normalización o de un error del programa.

Responde:

- ¿Qué regla aplica el script a las URL que no aplica a los dominios?
- ¿Por qué la salida neutraliza también los puntos de las IP, y qué convención alternativa podría documentarse?
- ¿Qué cambiaría en el recuento si la clave de deduplicación no incluyera el tipo?

## Resultado

Incorpora al [registro](registro-practica.md#normalización-y-deduplicación) la clave utilizada, el recuento con su unidad, los descartes con su motivo y la comparación con el script.

**Al terminar:** [continuar el Tema 8: Correlación de datos y falsos positivos](../../README.md#correlación-de-datos-y-falsos-positivos).
