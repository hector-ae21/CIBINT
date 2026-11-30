# Tema 6 · Contraste documental de casos reales

**Cuándo hacerlo:** después de [Casos de referencia](../README.md#casos-de-referencia).

Las lecturas son públicas y se limitan a los apartados indicados. No se visitan los dominios, direcciones ni archivos que mencionan los informes, y no se descargan muestras. Se conservan título, emisor, fecha y apartado de cada afirmación utilizada.

## APT1 y la pirámide del dolor: qué indicadores sirven

El 18 de febrero de 2013 Mandiant publicó el informe *APT1: Exposing One of China's Cyber Espionage Units*. El documento perfilaba un grupo de espionaje, defendía su relación con una unidad militar concreta y añadía anexos con miles de indicadores técnicos: dominios, direcciones, huellas de archivos y certificados. La [ficha de APT1 en ATT&CK (G0006)](https://attack.mitre.org/groups/G0006/) resume sus técnicas y enlaza el informe; la [publicación de Mandiant](https://cloud.google.com/blog/topics/threat-intelligence/apt1-exposing-one-of-chinas-cyber-espionage-units) se conserva en el blog de Google Cloud.

Pocos días después, el 1 de marzo de 2013, David Bianco publicó [*The Pyramid of Pain*](http://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html). Explica que lo que más le interesó del informe fueron sus anexos técnicos y que, al ver cómo se estaban utilizando, comprobó que casi nadie los empleaba de forma eficaz. La pirámide ordena los indicadores según el esfuerzo que le cuesta al atacante sustituirlos.

Responde:

1. ¿Qué parte del informe APT1 es atribución y qué parte es inteligencia técnica? ¿Qué destinatario necesita cada una?
2. Según la pirámide, ¿por qué una lista de huellas y direcciones pierde valor rápidamente una vez publicada?
3. ¿Qué tipo de información del informe sigue siendo útil años después, aunque la infraestructura haya cambiado?
4. Publicar indicadores ayuda a los defensores y también avisa al grupo descrito. ¿Qué consecuencias tiene eso para la vigencia de los indicadores de Operación Marea?

## Scattered Spider: comportamientos por encima de los indicadores

El aviso conjunto de CISA y el FBI [AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a) se publicó el 16 de noviembre de 2023 y se revisó el 29 de julio de 2025. Describe un grupo que utiliza ingeniería social contra servicios de soporte, mensajes de *phishing* y *smishing*, generación repetida de solicitudes MFA y herramientas legítimas de acceso remoto. Cada comportamiento aparece acompañado de su identificador de ATT&CK y una tabla final reúne las técnicas por táctica.

La [ficha G1015 de ATT&CK](https://attack.mitre.org/groups/G1015/) muestra además los nombres con los que distintos proveedores se refieren a actividad relacionada: Roasted 0ktapus, Octo Tempest, Storm-0875 y UNC3944, entre otros.

Responde:

1. Elige tres comportamientos del aviso que se describen con su técnica. ¿Qué evidencia necesitaría una organización para afirmar que ha observado cada uno?
2. El aviso menciona herramientas legítimas de acceso remoto ([T1219](https://attack.mitre.org/techniques/T1219/)). ¿Por qué una huella de esas herramientas no sirve, por sí sola, como indicador de compromiso? Relaciónalo con MAR-I09.
3. ¿Qué medidas recomendadas en el aviso protegen frente a un comportamiento aunque cambien dominios y direcciones?
4. Los nombres asociados de G1015 proceden de distintos proveedores. ¿Significa que todos describen exactamente el mismo conjunto de personas y operaciones? ¿Qué implica para MAR-F03?

## Resultado del contraste

Completa una tabla con: afirmación, emisor, fecha de publicación, tipo (atribución, comportamiento o indicador), limitación y uso defensivo que permite. Separa la fecha del hecho descrito, la de publicación y la de tu consulta. Estas lecturas no son evidencia de Operación Marea ni permiten relacionar la campaña Lodo con un grupo real.

**Al terminar:** [Marea · Actor, atribución y nota final](operacion-marea/05-actor-y-nota-final.md) o [volver al Tema 6](../README.md#casos-de-referencia).
