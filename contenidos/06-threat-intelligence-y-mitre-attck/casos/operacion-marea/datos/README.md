# Operación Marea · Diccionario de datos

[Situación del caso](../README.md#situación) · [Volver al Tema 6](../../../README.md)

Todos los datos son ficticios. Garza Suministros, el CSIRT sectorial, el proveedor Z, la plataforma de intercambio, el grupo «Ostra Parda» y la campaña «Lodo» se han inventado para el caso. Los dominios usan `.example` y las direcciones pertenecen a los intervalos reservados para documentación. No hay muestras de malware en el expediente.

## Archivos y unidades

| Archivo | Unidad | Campos principales |
|---|---|---|
| [fuentes.csv](fuentes.csv) | Ficha de fuente MAR-F | Tipo, emisor, fecha, etiqueta TLP del supuesto, origen de la información, uso permitido y limitación |
| [indicadores.csv](indicadores.csv) | Indicador MAR-I | Tipo, valor neutralizado, contexto declarado, primera y última observación y fuente |
| [observaciones.csv](observaciones.csv) | Evento interno MAR-O | Fecha UTC, sistema, cuenta o equipo, descripción e indicador relacionado |
| [comportamientos-boletin.csv](comportamientos-boletin.csv) | Comportamiento MAR-B | Descripción del boletín, técnica que indica el boletín y número de entidades donde se describe |
| [inventario-software.csv](inventario-software.csv) | Software aprobado MAR-S | Nombre interno, huella SHA-256, estado y equipos con agente |
| [capa-boletin.json](capa-boletin.json) | Capa de ATT&CK Navigator | Técnicas del boletín con puntuación de 1 a 3 y comentario |

## Valores neutralizados

Los dominios, direcciones IP, URL y correos se escriben **neutralizados**: el punto se sustituye por `[.]` y `https` por `hxxps`. Así no se convierten en enlaces activos al abrir el archivo en un editor o una hoja de cálculo. Para compararlos con otras fuentes se restituye el valor en una copia de trabajo, nunca para visitarlo.

Las huellas SHA-256 de MAR-I06 a MAR-I09 se han calculado sobre cadenas de texto del tipo `MAR-muestra-ficticia-zip`. No corresponden a ningún archivo malicioso y pueden recalcularse con CyberChef o con `sha256sum` para comprobarlo. No se envían a servicios de análisis.

## Interpretación de los campos

- `primera_observacion_utc` y `ultima_observacion_utc` son fechas de la fuente que publica el indicador. No equivalen a la fecha de creación de la infraestructura ni a su retirada.
- `contexto_declarado` resume lo que afirma la fuente. No es una comprobación propia.
- `indicador_relacionado` en las observaciones internas indica la relación que anota el SOC de Garza. Puede contener varios valores separados por punto y coma o `ninguno`.
- `tecnica_indicada_por_el_boletin` reproduce la asignación del boletín. Forma parte del ejercicio revisarla con la descripción oficial de ATT&CK; no debe copiarse como correcta.
- `entidades_donde_se_observo` cuenta entidades del boletín, no víctimas totales de la campaña.
- `tlp_supuesto` es la etiqueta con la que se distribuyó cada fuente dentro de la ficción. El expediente puede publicarse porque es material de prueba; ese hecho no autoriza a publicar fuentes reales con la misma etiqueta.

## Fechas y alcance

Se trabaja en UTC con corte el **21 de noviembre de 2026 a las 12:00**. MAR-F08 es la base de conocimiento de ATT&CK consultada para resolver el caso; su fecha es posterior al corte porque no aporta hechos de Garza, sino el marco para describirlos.

El resumen de registros MAR-F05 es una exportación mínima preparada por el SOC. No contiene los registros originales completos ni permite reconstruir todo lo ocurrido en otros equipos. El inventario MAR-F06 solo cubre equipos con agente de gestión.

Los archivos CSV usan UTF-8, saltos de línea LF y no contienen comas dentro de las celdas.

[Volver al caso](../README.md) · [Registro de práctica](../registro-practica.md)
