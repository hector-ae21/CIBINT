# Telar · Correlación y falsos positivos

**Cuándo hacerlo:** después de [Correlación de datos y falsos positivos](../../README.md#correlación-de-datos-y-falsos-positivos).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Interpretar las coincidencias entre indicadores y alertas, estudiar el efecto de la ventana temporal y de la regla de contexto, y decidir qué coincidencias merecen revisión humana prioritaria. Se utilizan [alertas-internas.csv](datos/alertas-internas.csv), [contexto-infraestructura.csv](datos/contexto-infraestructura.csv) y la salida del script.

## Ejemplo resuelto

El indicador `factura-sauce[.]example` coincide con TEL-A01, una alerta de la pasarela de correo del 25 de noviembre a las 08:14 UTC para el equipo E-12. La alerta cae dentro del periodo observado por las fuentes, con margen de 24 horas, y el valor no figura en la lista de contexto. El estado automático es `prioridad_revision`.

Fíjate en la diferencia entre lo que puede sostenerse y lo que no. Puede sostenerse que el mismo dominio aparece en el informe sectorial y en una alerta de correo de Sauce, dentro del periodo de la campaña descrita. No puede sostenerse que E-12 esté comprometido o que el usuario abriera el enlace. La acción registrada es `entregado_con_aviso`; la revisión corresponde al SOC.

## Trabajo

1. Ejecuta `node correlacionar.mjs` y completa una fila por indicador:

| Indicador TEL-I | Alertas en ventana | Alertas fuera de ventana | Marcas | Estado automático | Qué puede sostenerse | Qué no demuestra |
|---|---|---|---|---|---|---|
| | | | | | | |

2. Reúne las alertas del equipo E-12. ¿Qué secuencia temporal muestran? ¿Qué relación tienen TEL-A02 con el indicador IP y con el indicador URL? Explica qué significa la etiqueta `(host)`.
3. Ejecuta `node correlacionar.mjs --ventana-horas 48`. ¿Qué indicador cambia de estado? ¿Qué argumento justificaría usar 24 o 48 horas para ese tipo de indicador?
4. Ejecuta `node correlacionar.mjs --caducidad-dias 400`. ¿Qué ocurre con `portal-sauce-acceso[.]example`? ¿Por qué una alerta bloqueada del 26 de noviembre no basta para tratarlo como parte de la campaña actual?
5. Explica por qué `198[.]51[.]100[.]10` aparece en tres alertas de tres equipos distintos y aun así no debería bloquearse sin revisar. Compara su número de fuentes independientes con el de `factura-sauce[.]example`.
6. Ejecuta `node correlacionar.mjs --regla-sufijo simple`. ¿Qué indicadores pasan a marcarse como `dominio_propio`? ¿Es un falso positivo o un falso negativo? ¿Qué consecuencia tendría en la decisión del SOC?
7. ¿Por qué TEL-A10 no se relaciona con ningún indicador? ¿Debe registrarse?

## Bloqueo automático

Con la tabla anterior, valora la propuesta de bloquear en el cortafuegos todo lo que llega del feed:

| Indicador | ¿Bloquear? | Motivo | Revisión previa necesaria | Responsable propuesto |
|---|---|---|---|---|
| | | | | |

## Resultado

Incorpora al [registro](registro-practica.md#correlación-y-falsos-positivos) la tabla de indicadores, los parámetros utilizados en cada ejecución y la valoración del bloqueo. Acompaña cada estado automático de tu interpretación: el programa propone, tú explicas qué significa.

**Al terminar:** [continuar el Tema 8: APIs, claves y límites de uso](../../README.md#apis-claves-y-límites-de-uso).
