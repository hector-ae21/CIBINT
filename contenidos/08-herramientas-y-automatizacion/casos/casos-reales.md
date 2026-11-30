# Tema 8 · Contraste documental de casos reales

**Cuándo hacerlo:** después de [Casos de referencia](../README.md#casos-de-referencia).

Las dos lecturas son públicas y basta con los apartados señalados. Anota título, autor, fecha y referencia de cada afirmación que utilices. No busques copias del código, claves ni archivos relacionados con los incidentes: no hacen falta para responder.

## CrowdStrike, Channel File 291: validar contra la suposición equivocada

El [análisis de causa raíz publicado por CrowdStrike el 6 de agosto de 2024](https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf) explica el fallo del 19 de julio de 2024. Una plantilla definía 21 campos de entrada; el sensor proporcionaba 20. El validador de contenido evaluó las nuevas instancias con la expectativa de 21 entradas, las pruebas utilizaban un comodín en el campo 21 que ocultaba el problema y el contenido se distribuyó sin despliegue escalonado. Entre las medidas descritas figuran comprobaciones del número de campos, comprobaciones de límites en tiempo de ejecución y capas adicionales de despliegue.

Fíjate en quién escribe: la fuente es el propio fabricante. Atribúyele lo que afirma y no lo presentes como una verificación independiente.

Responde:

1. ¿Por qué un validador que comparte la suposición del sistema que valida no detecta el error?
2. ¿Qué equivalente tiene en un flujo de inteligencia una prueba que solo usa datos «cómodos», como el comodín del campo 21?
3. ¿Qué significa el despliegue escalonado aplicado a la exportación automática de indicadores hacia sistemas de bloqueo?
4. ¿Qué punto de revisión humana y qué condición de parada añadirías al flujo de Telar a partir de esta lectura?

## Toyota, T-Connect: una clave en un repositorio público

El [comunicado de Toyota del 7 de octubre de 2022](https://global.toyota/jp/newsroom/corporate/38095972.html), en japonés, informa de que una empresa contratada para desarrollar la web de usuarios de T-Connect publicó por error parte del código fuente en GitHub en diciembre de 2017, en contra de las normas de manejo. El código contenía una clave de acceso a un servidor de datos con direcciones de correo y números de gestión de clientes, hasta 296.019 registros. La exposición se detectó el 15 de septiembre de 2022, el código se hizo privado ese día y la clave se cambió el 17 de septiembre. La empresa indicó que no había confirmado uso indebido de los datos.

Si usas un traductor automático, anótalo en el registro y comprueba las cifras y fechas en el original.

Responde:

1. ¿Qué medidas de este tema habrían evitado que la clave llegara al código publicado?
2. ¿Por qué hacer privado el repositorio no bastaba y fue necesario cambiar la clave?
3. ¿Qué diferencia hay entre «no se ha confirmado uso indebido» y «no hubo uso indebido»? Relaciónalo con los resultados vacíos de una API.
4. ¿Qué obligaciones tendría un proveedor que desarrolla un script de automatización para un cliente respecto de las claves que utiliza?

## Resultado del contraste

Completa una tabla con: afirmación, fuente primaria, fecha del hecho, fecha de publicación, limitación y medida aplicable a un flujo propio. No necesitas datos técnicos fuera de los documentos citados.

| Afirmación | Fuente primaria | Fecha del hecho | Fecha de publicación | Limitación | Medida aplicable al flujo |
|---|---|---|---|---|---|
| | | | | | |

**Al terminar:** [volver al Tema 8: Cierre de la asignatura](../README.md#cierre-de-la-asignatura).
