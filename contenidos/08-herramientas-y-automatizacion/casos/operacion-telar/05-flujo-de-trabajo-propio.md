# Telar · Flujo de trabajo propio

**Cuándo hacerlo:** después de [Construcción de un flujo de trabajo propio](../../README.md#construcción-de-un-flujo-de-trabajo-propio).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Responder al encargo con una propuesta de flujo diario que Sauce pueda aprobar, y con una nota breve para sus responsables. Se utiliza el expediente completo y el [registro de práctica](registro-practica.md), no fuentes nuevas.

## Diseño del flujo

Dibuja el flujo en PlantUML, como los diagramas de la asignatura, o en un esquema equivalente. Debe incluir al menos: entradas, conservación de originales, normalización, deduplicación, correlación, puntos de revisión humana, condiciones de parada, salidas y retroalimentación.

Completa después:

| Paso | Automático o humano | Entrada | Regla o criterio | Salida | Registro que deja | Condición de parada |
|---|---|---|---|---|---|---|
| | | | | | | |

Responde:

1. ¿Qué pasos se ejecutarían de forma programada y cuáles nunca sin una persona?
2. ¿Quién mantiene la lista de contexto, con qué periodicidad y cómo se registra cada cambio?
3. ¿Qué condición detendría el flujo antes de exportar indicadores al cortafuegos?
4. ¿Dónde y cómo se usaría, si se usara, un asistente de IA? ¿Qué datos del caso no recibiría nunca?
5. ¿En qué formato y con qué etiqueta TLP se compartirían los indicadores revisados con el proveedor de seguridad gestionada de Sauce?

## Nota para los destinatarios

Redacta una nota de **hasta 400 palabras** que incluya:

1. Decisión que se necesita tomar sobre el bloqueo automático del feed.
2. Indicadores que requieren revisión prioritaria, con referencias TEL y unidades de recuento claras.
3. Coincidencias que no deben tratarse como bloqueo sin revisión y su motivo.
4. Flujo propuesto, con sus puntos de revisión humana.
5. Limitaciones: lo que el flujo no puede saber por sí solo.

## Defensa del razonamiento

Prepárate para explicar qué cambiaría la conclusión si el feed dejara de declarar su origen, si la lista de contexto tuviera un error como la regla de sufijo simple o si el SOC exportara las alertas en hora local sin zona. Justifica también por qué no se recomienda distribuir el bloqueo a todos los sistemas a la vez, relacionándolo con el [contraste de casos reales](../casos-reales.md).

## Resultado

Conserva el diagrama, la tabla y la nota en el [registro](registro-practica.md#flujo-de-trabajo-y-nota-final). No se publica ningún dato ajeno al expediente.

**Al terminar:** [continuar el Tema 8: Medir una muestra](../../README.md#medir-una-muestra-qué-apartados-usan-los-informes-profesionales).
