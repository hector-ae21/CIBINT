# Recursos · Análisis y elaboración de informes

[Volver al tema](README.md) · [Herramientas](herramientas.md) · [Definiciones](definiciones.md)

Referencias consultadas el **30 de noviembre de 2026**. Las páginas pueden cambiar de ubicación o contenido. Las lecturas se limitan a los capítulos o apartados indicados; no es necesario leer las obras completas para seguir el tema.

## Técnicas y estándares analíticos

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| Richards J. Heuer Jr., CIA Center for the Study of Intelligence, [Psychology of Intelligence Analysis](https://www.cia.gov/resources/csi/books-monographs/psychology-of-intelligence-analysis-2/) (1999); [versión en PDF](https://www.cia.gov/resources/csi/static/Pyschology-of-Intelligence-Analysis.pdf) | Capítulo 8, *Analysis of Competing Hypotheses*; capítulos 9 a 12 sobre sesgos | Pasos del ACH y sesgos de evaluación de la evidencia |
| CIA, [A Tradecraft Primer: Structured Analytic Techniques for Improving Intelligence Analysis](https://www.cia.gov/resources/csi/static/Tradecraft-Primer-apr09.pdf) (marzo de 2009) | Comprobación de supuestos clave, indicadores, ACH, abogado del diablo y equipo rojo | Elección de técnicas según el problema |
| ODNI, [Intelligence Community Directive 203: Analytic Standards](https://www.dni.gov/files/documents/ICD/ICD-203.pdf) (2 de enero de 2015) | Estándares de rigor y tabla de expresiones de probabilidad | Escala de lenguaje estimativo y separación entre probabilidad y confianza |

El sitio de ODNI puede rechazar descargas automatizadas; desde un navegador el documento se abre con normalidad.

## Difusión e intercambio

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| FIRST, [Traffic Light Protocol (TLP) 2.0](https://www.first.org/tlp/) | Definición de cada etiqueta y su uso | Elegir la etiqueta según la parte más sensible del informe |
| NIST, [SP 800-150: Guide to Cyber Threat Information Sharing](https://csrc.nist.gov/pubs/sp/800/150/final) (octubre de 2016) | Objetivos del intercambio, reglas y gestión de la información compartida | Decidir qué se comparte, con quién y con qué condiciones |

## Casos documentados

| Caso y fuente primaria | Lectura necesaria | Aplicación |
|---|---|---|
| Cisco Talos, [Olympic Destroyer Takes Aim At Winter Olympics](https://blog.talosintelligence.com/2018/02/olympic-destroyer.html), 12 de febrero de 2018 | Introducción y funcionamiento general | Distinguir descripción técnica y atribución |
| Cisco Talos, [Who Wasn't Responsible for Olympic Destroyer?](https://blog.talosintelligence.com/2018/03/who-wasnt-responsible-for-olympic.html), 26 de febrero de 2018 | Coincidencias de código con varios grupos y conclusiones | Prudencia en la atribución y falsas banderas |
| Kaspersky, Securelist, [OlympicDestroyer is here to trick the industry](https://securelist.com/olympicdestroyer-is-here-to-trick-the-industry/84295/), 8 de marzo de 2018 | Análisis de la cabecera manipulada y conclusiones | Pistas fáciles de fabricar y su peso en la atribución |
| Departamento de Justicia de Estados Unidos, [acusación contra seis oficiales del GRU](https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and), 19 de octubre de 2020 | Párrafos sobre Olympic Destroyer | Atribución posterior por una autoridad, con otras fuentes y otro estándar de prueba |
| CISA, FBI y otros organismos, [AA23-320A: Scattered Spider](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a), 16 de noviembre de 2023, revisado el 29 de julio de 2025 | Resumen, estructura de apartados e historial de revisiones | Modelo de producto para varios públicos y actualización de un informe |

Los ejercicios están en [Casos reales](casos/casos-reales.md). Estas lecturas no son evidencia de la entidad ficticia de [Operación Atalaya](casos/operacion-atalaya/README.md).

## Estudios sobre informes de inteligencia

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| Shakhzod Yuldoshkhujaev, Mijin Jeon, Doowon Kim, Nick Nikiforakis y Hyungjoon Koo, [A Decade-long Landscape of Advanced Persistent Threats: Longitudinal Analysis and Global Trends](https://arxiv.org/abs/2509.07457), ACM CCS 2025 (versión de arXiv revisada el 6 de enero de 2026), consultado el 14 de diciembre de 2026 | Recogida de los informes, método de extracción y tabla 6, con los elementos que contiene cada informe | Frecuencia de la atribución, la victimología y los identificadores en 1.509 informes sobre APT |
| [Muestra de informes de la asignatura](../08-herramientas-y-automatizacion/muestra-informes/README.md), 37 informes publicados entre julio y diciembre de 2026 | Libro de códigos y datos | Frecuencia de los apartados, la confianza y las evidencias de atribución |

## Escritura, revisión y diagramas

| Recurso | Lectura | Aplicación |
|---|---|---|
| PlantUML, [documentación en español](https://plantuml.com/es/) y [diagramas de actividad](https://plantuml.com/es/activity-diagram-beta) | Sintaxis básica | Árboles de hipótesis, flujos y cronologías en texto |
| PlantUML, [servidor](https://plantuml.com/es/server) y [extensión para VS Code](https://marketplace.visualstudio.com/items?itemName=jebbs.plantuml) | Representación en línea o en local | Elegir dónde se genera la imagen según la sensibilidad del diagrama |
| [diagrams.net](https://www.drawio.com/) | Editor de diagramas | Diagramas libres con archivo editable |
| [LibreOffice Calc](https://www.libreoffice.org/discover/calc/) | Hoja de cálculo libre | Matriz ACH y cronologías |
| Git, [Pro Git en español](https://git-scm.com/book/es/v2) y [git diff](https://git-scm.com/docs/git-diff) | Historial y comparación de versiones | Revisar cambios del informe |
| GitHub, [Acerca de las revisiones de solicitudes de incorporación de cambios](https://docs.github.com/es/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews) | Comentarios por línea y estados de revisión | Revisión por pares del informe |
| Microsoft, [Measure-Object](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/measure-object) | Parámetro `-Word` | Recuento aproximado de palabras |
| LanguageTool, [política de privacidad](https://languagetool.org/legal/privacy) | Tratamiento del texto enviado | Decidir si un corrector en línea es adecuado para un informe |

[Volver al tema](README.md)
