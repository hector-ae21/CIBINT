# Telar · Automatización y registro

**Cuándo hacerlo:** después de [Reproducibilidad, registro de ejecución e integridad](../../README.md#reproducibilidad-registro-de-ejecución-e-integridad).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Comprobar si el script es reproducible e idempotente, leer su registro de ejecución y diseñar, sobre el papel, cómo se comportaría una consulta a una API dentro del mismo flujo. No se crean cuentas ni claves.

## Ejemplo resuelto

El registro `salida/registro-ejecucion.json` incluye la huella SHA-256 de `datos/alertas-internas.csv`. Si otra persona obtiene una salida distinta con los mismos parámetros, lo primero es comparar esa huella: si no coincide, las entradas no eran las mismas y la diferencia no se atribuye al programa.

## Reproducibilidad e idempotencia

1. Ejecuta dos veces `node correlacionar.mjs` y calcula la huella de cada salida:

```powershell
Get-FileHash salida/correlacion.csv -Algorithm SHA256
Get-FileHash salida/registro-ejecucion.json -Algorithm SHA256
```

2. ¿Qué archivo conserva la misma huella y cuál cambia? Localiza en el registro el campo que explica la diferencia.
3. Ejecuta `node correlacionar.mjs --ventana-horas 48` y compara de nuevo. ¿Dónde queda constancia del cambio de parámetro?
4. Ejecuta `node correlacionar.mjs --verificar`. ¿Qué comprueba además de las huellas?
5. Copia la carpeta del caso a un directorio de trabajo fuera del repositorio, cambia una fecha de `datos/alertas-internas.csv` en la copia y ejecuta allí `--verificar`. Describe el mensaje y explica por qué no deben regenerarse las huellas para «arreglarlo».

| Ejecución | Parámetros | Huella de correlacion.csv | Huella del registro | Cambio observado y explicación |
|---|---|---|---|---|
| | | | | |

## Lectura del registro de ejecución

Completa con el contenido del registro:

| Campo del registro | Valor | Para qué sirve en una revisión |
|---|---|---|
| | | |

Explica por qué el registro no sustituye tu bitácora y qué deberías anotar en ella en cada ejecución.

## Diseño de una consulta a una API

Supón que el flujo de Telar se amplía con una consulta diaria a un servicio de reputación con límite de 4 peticiones por minuto y 500 al día. Sin escribir código que se conecte, describe:

| Situación | Código o señal de respuesta | Estado que registra el flujo | Acción siguiente |
|---|---|---|---|
| Coincidencia en el servicio | | | |
| Consulta válida sin coincidencia | | | |
| Clave ausente o no autorizada | | | |
| Límite superado | | | |
| Error del servidor | | | |
| Respuesta con más páginas | | | |

Añade dónde se guardaría la clave, qué indicadores no se enviarían nunca a ese servicio y por qué.

## Resultado

Incorpora al [registro](registro-practica.md#automatización-y-registro) la tabla de ejecuciones, la lectura del registro y el diseño de la consulta. Deja claro qué has ejecutado y qué solo has diseñado.

**Al terminar:** [continuar el Tema 8: Formatos de intercambio: CSV, JSON, STIX y MISP](../../README.md#formatos-de-intercambio-csv-json-stix-y-misp).
