# Recursos · Herramientas y automatización del analista

[Volver al tema](README.md) · [Herramientas](herramientas.md) · [Definiciones](definiciones.md)

Referencias consultadas el **30 de noviembre de 2026**. Las páginas técnicas, sus límites de uso y sus condiciones pueden cambiar. Las lecturas permiten verificar el tema sin consultar servicios externos con los datos del caso.

## Plataformas y herramientas

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| GCHQ, [CyberChef](https://github.com/gchq/CyberChef) | Recetas y operaciones | Transformar y neutralizar indicadores de forma reproducible |
| jq, [jq Manual](https://jqlang.org/manual/) | Filtros, `select` y formatos de salida | Extraer campos de respuestas JSON |
| pandas, [documentación](https://pandas.pydata.org/docs/) | Lectura de CSV y agrupaciones | Procesar tablas con un script propio |
| Node.js, [módulo crypto](https://nodejs.org/api/crypto.html) | Cálculo de huellas | Registrar entradas y salidas de un script |
| MISP Project, [documentación](https://www.misp-project.org/documentation/) | Eventos, atributos, distribución | Compartir indicadores con contexto |
| MISP Project, [feeds](https://www.misp-project.org/feeds/) | Fuentes que pueden importarse | Valorar qué se incorpora de forma periódica |
| MISP, [misp-warninglists](https://github.com/MISP/misp-warninglists) | Listas de posibles falsos positivos | Diseñar listas de contexto |
| Filigran, [documentación de OpenCTI](https://docs.opencti.io/latest/) | Modelo de datos y conectores | Relacionar indicadores, comportamientos e informes |
| SpiderFoot, [repositorio](https://github.com/smicallef/spiderfoot) | Módulos | Limitar la obtención automatizada |
| Git, [documentación](https://git-scm.com/docs) | Historial y `.gitignore` | Versionar el flujo sin publicar secretos |
| GitHub, [About secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning) | Detección de secretos en repositorios | Entender por qué la detección no sustituye la prevención |
| Microsoft, [Task Scheduler](https://learn.microsoft.com/en-us/windows/win32/taskschd/task-scheduler-start-page) | Tareas programadas en Windows | Programar ejecuciones con registro |
| man7.org, [crontab(5)](https://man7.org/linux/man-pages/man5/crontab.5.html) | Sintaxis de `cron` | Programar ejecuciones en sistemas tipo Unix |
| n8n, [documentación](https://docs.n8n.io/) | Nodos, disparadores y credenciales | Valorar un orquestador visual |
| VirusTotal, [Public vs Premium API](https://docs.virustotal.com/reference/public-vs-premium-api) | Límites y condiciones de la API pública | Diseñar consultas que respeten los límites |

## Formatos y estándares

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| IETF, [RFC 4180](https://www.rfc-editor.org/rfc/rfc4180) | Formato CSV | Entender comillas, separadores y saltos de línea |
| IETF, [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) | Formato JSON | Validar respuestas de API |
| OASIS, [STIX Version 2.1](https://docs.oasis-open.org/cti/stix/v2.1/stix-v2.1.html) | Objeto `indicator`, patrones y fechas de validez | Representar indicadores de forma estándar |
| OASIS, [documentación de CTI](https://oasis-open.github.io/cti-documentation/) | Introducción a STIX y TAXII | Contexto del intercambio estandarizado |
| MITRE, [attack-stix-data](https://github.com/mitre-attack/attack-stix-data) | ATT&CK en STIX 2.1 | Relacionar indicadores con técnicas |
| FIRST, [Traffic Light Protocol](https://www.first.org/tlp/) | Etiquetas TLP 2.0 | Etiquetar exportaciones y salidas |
| NIST, [SP 800-150, Guide to Cyber Threat Information Sharing](https://csrc.nist.gov/pubs/sp/800/150/final) | Compartición de información de amenazas | Planificar qué se comparte, con quién y cómo |
| IETF, [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737) y [RFC 2606](https://www.rfc-editor.org/rfc/rfc2606) | Direcciones y nombres reservados | Uso de datos de documentación en el caso |

## Seguridad del flujo

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| OWASP, [Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) | Almacenamiento, rotación y detección de secretos | Gestionar claves de API |
| NCSC, [Guidelines for secure AI system development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development) | Riesgos de sistemas de IA | Valorar la IA dentro de un flujo |
| NIST, [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) | Gestión de riesgos de IA | Contexto para decidir usos permitidos |

## Casos documentados

| Caso y fuente primaria | Lectura necesaria | Exclusiones |
|---|---|---|
| CrowdStrike, [External Technical Root Cause Analysis, Channel File 291](https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf), 6 de agosto de 2024 | Apartados de hallazgos y medidas: campos de entrada, validador, pruebas y despliegue escalonado | No se valora la responsabilidad contractual ni el impacto económico |
| CrowdStrike, [Remediation and Guidance Hub](https://www.crowdstrike.com/falcon-content-update-remediation-and-guidance-hub/) | Contexto y documentos relacionados | Fuente complementaria del mismo emisor |
| Toyota Motor Corporation, [comunicado sobre T-Connect](https://global.toyota/jp/newsroom/corporate/38095972.html), 7 de octubre de 2022 (en japonés) | Fechas, causa declarada y medidas | No se buscan el repositorio ni la clave expuestos |

Los ejercicios están en [Casos reales](casos/casos-reales.md). Estas lecturas no son evidencia de la entidad ficticia de [Operación Telar](casos/operacion-telar/README.md).
