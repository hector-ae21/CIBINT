# Tema 7 · Contraste documental de casos reales

**Cuándo hacerlo:** después de [Casos de referencia y criterio del analista](../README.md#casos-de-referencia-y-criterio-del-analista).

Las lecturas son públicas y se limitan a los apartados señalados. No se descargan muestras de malware ni se visitan los indicadores que aparezcan en los artículos. Se conserva título, autor, fecha y referencia de cada afirmación utilizada.

## Olympic Destroyer: atribución y falsas banderas

El 9 de febrero de 2018, durante la ceremonia de inauguración de los Juegos Olímpicos de Invierno de PyeongChang, un malware destructivo afectó a sistemas de la organización. Tres publicaciones permiten seguir cómo evolucionó el análisis:

- Cisco Talos describió el funcionamiento del malware el [12 de febrero de 2018](https://blog.talosintelligence.com/2018/02/olympic-destroyer.html), sin atribuirlo.
- El [26 de febrero de 2018](https://blog.talosintelligence.com/2018/03/who-wasnt-responsible-for-olympic.html), Talos analizó las coincidencias de código con varios grupos conocidos y explicó por qué no bastaban para señalar a ninguno.
- El [8 de marzo de 2018](https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295/), Kaspersky documentó que una cabecera del binario había sido manipulada para parecerse a la de otro grupo.

El 19 de octubre de 2020, el [Departamento de Justicia de Estados Unidos](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and) acusó a seis oficiales de la inteligencia militar rusa por varias operaciones, entre ellas esta. Esa atribución procede de otra fuente, con otros medios de obtención y otro estándar de prueba.

Responde:

1. ¿Qué pistas eran fáciles de fabricar para quien preparó el malware y cuáles habrían sido más difíciles de imitar?
2. ¿Qué sesgos del tema habrían favorecido una atribución en las primeras semanas? Relaciona cada uno con una afirmación concreta de las lecturas.
3. Redacta una valoración de atribución tal como podría haberse escrito a finales de febrero de 2018, con probabilidad y confianza separadas.
4. ¿Qué diferencia hay entre la atribución de un proveedor de seguridad y la de una autoridad judicial? ¿Una confirma necesariamente a la otra?
5. ¿Qué aplicación tiene este caso a la reivindicación del grupo «Cobalto» en Operación Atalaya y qué parte no puede trasladarse sin más?

## AA23-320A: un informe para varios públicos

El [aviso conjunto AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a), publicado el 16 de noviembre de 2023 por CISA y FBI con otros organismos y revisado el 29 de julio de 2025, describe la actividad del grupo conocido como Scattered Spider. La práctica se limita a su estructura, su resumen y su historial de revisiones; no se utilizan sus indicadores.

Responde:

1. ¿Qué responde el resumen inicial? ¿Cumple el principio BLUF?
2. ¿Qué apartados se dirigen a un público ejecutivo y cuáles a un público técnico? ¿Cómo se nota en el vocabulario?
3. ¿Cómo atribuye el aviso cada comportamiento: como hecho, como observación de los organismos firmantes o como información de terceros?
4. ¿Qué etiqueta de difusión tiene y qué implica para su reutilización?
5. ¿Qué indica el historial de revisiones sobre la forma de actualizar un informe cuando cambia la información? ¿Qué conviene copiar para el informe de Atalaya?

## Resultado del contraste

Completa una tabla con: afirmación, emisor, fecha, tipo (hecho, inferencia o afirmación atribuida), confianza que le darías y limitación. Separa la fecha del hecho de la fecha de publicación y de tu consulta. No se exige valorar la atribución final de Olympic Destroyer, sino explicar qué permitía afirmar cada fuente en su momento.

**Al terminar:** [Atalaya · Informe y audiencias](operacion-atalaya/05-informe-y-audiencias.md) o [volver al Tema 7](../README.md#una-vista-completa).
