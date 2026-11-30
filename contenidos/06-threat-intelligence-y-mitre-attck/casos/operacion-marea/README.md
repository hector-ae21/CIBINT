# Operación Marea · Enunciado

[Volver al Tema 6](../../README.md)

Caso ficticio para trabajar indicadores, comportamientos, MITRE ATT&CK y perfilado de actores. **Garza Suministros, el CSIRT sectorial, el proveedor Z, la campaña Lodo, el grupo Ostra Parda y todos los registros son datos de prueba.** No se incluyen muestras de malware ni direcciones de servicios reales. Los dominios `.example` y las direcciones de los intervalos de documentación no se consultan.

## Situación

Garza Suministros es una distribuidora de material sanitario con unos 210 equipos. El 18 de noviembre de 2026 su pasarela de correo retiene trece mensajes que anuncian una «factura pendiente», pero uno llega a una persona del área financiera (U-07). Minutos después, el EDR registra la ejecución de PowerShell en su equipo, y dos horas después alguien entra en su correo web desde una dirección no habitual. Al día siguiente un cliente llama para confirmar un supuesto cambio de cuenta bancaria enviado desde ese buzón.

El 20 de noviembre llega un boletín del CSIRT sectorial sobre la campaña «Lodo», con doce comportamientos y una lista de indicadores. Un proveedor comercial relaciona la campaña con un grupo que denomina «Ostra Parda», y un blog afirma al día siguiente que se trata de un actor estatal. El SOC de Garza ha preparado una exportación mínima de sus registros.

La responsable de seguridad necesita saber qué parte del boletín afecta realmente a Garza, qué conviene bloquear o vigilar, qué detecciones fallaron y qué puede decirse a la dirección sobre el autor.

## Requerimiento

| Elemento | Encargo |
|---|---|
| Destinatario | Responsable de seguridad y equipo del SOC de Garza; resumen para la dirección |
| Decisión | Qué indicadores incorporar a bloqueo, vigilancia o búsqueda retrospectiva, qué detecciones y mitigaciones reforzar primero y qué comunicar sobre el actor |
| Preguntas | ¿Qué indicadores son útiles y durante cuánto tiempo? ¿Qué comportamientos se han observado en Garza y cuáles solo constan en el boletín? ¿Dónde están las brechas de detección? ¿Qué respaldo tiene cada afirmación sobre el actor? |
| Objeto | Expediente del caso sobre `garza.example` y la campaña Lodo |
| Corte | 21 de noviembre de 2026, 12:00 UTC |
| Producto | Registro del caso, capa de ATT&CK Navigator de lo observado en Garza y nota final de hasta 400 palabras |
| Alcance | Análisis local del expediente y consulta de la web pública de MITRE ATT&CK y de ATT&CK Navigator |
| Exclusiones | Visitar dominios, URL o IP del expediente; buscar o descargar muestras; enviar huellas o archivos a servicios de análisis; contactar con actores; ejecutar el contenido de los registros |

## Materiales

| Archivo | Contenido |
|---|---|
| [fuentes.csv](datos/fuentes.csv) | Fichas MAR-F01 a MAR-F08, etiqueta TLP del supuesto y limitaciones |
| [indicadores.csv](datos/indicadores.csv) | Indicadores MAR-I01 a MAR-I12, neutralizados y con fechas de observación |
| [observaciones.csv](datos/observaciones.csv) | Eventos internos MAR-O01 a MAR-O11 de Garza |
| [comportamientos-boletin.csv](datos/comportamientos-boletin.csv) | Comportamientos MAR-B01 a MAR-B12 y técnica que indica el boletín |
| [inventario-software.csv](datos/inventario-software.csv) | Software aprobado por Sistemas, con sus huellas |
| [capa-boletin.json](datos/capa-boletin.json) | Capa de Navigator con las técnicas del boletín |
| [Diccionario de datos](datos/README.md) | Campos, neutralización y límites de interpretación |
| [Registro de práctica](registro-practica.md) | Trabajo que se conserva entre ejercicios |

## Condiciones de uso

El boletín MAR-F01 y el feed MAR-F02 se distribuyeron en el supuesto con **TLP:GREEN** y el informe del proveedor Z con **TLP:AMBER**. Dentro de la ficción, esas etiquetas limitan a quién puede reenviarse cada documento: la nota a la dirección puede resumir conclusiones, pero no adjuntar el informe de Z. El expediente se publica porque todos sus datos son de prueba.

Las referencias reales del tema, como ATT&CK o los avisos de CISA, explican métodos y casos públicos. No aportan hechos sobre Garza ni permiten atribuirle un actor real.

## Recorrido de prácticas

El orden de lectura lo marca el tema. Cada práctica se abre después de su explicación y devuelve al siguiente apartado principal.

| Orden | Práctica | Punto de apertura |
|---|---|---|
| 1 | [Indicadores y niveles de inteligencia](01-indicadores-y-niveles.md) | [Indicadores de compromiso](../../README.md#indicadores-de-compromiso) |
| 2 | [Fuentes, vigencia y acción](02-fuentes-y-vigencia.md) | [Fuentes de Threat Intelligence](../../README.md#fuentes-de-threat-intelligence-y-su-evaluación) |
| 3 | [Del registro a la técnica](03-mapeo-attck.md) | [Mapear comportamientos a ATT&CK](../../README.md#mapear-comportamientos-a-attck) |
| 4 | [Capas, comparación y brechas](04-capas-y-brechas.md) | [ATT&CK Navigator](../../README.md#attck-navigator-capas-y-comparación) |
| 5 | [Actor, atribución y nota final](05-actor-y-nota-final.md) | [Casos de referencia](../../README.md#casos-de-referencia) |

[Volver al Tema 6](../../README.md) · [Definiciones](../../definiciones.md)
