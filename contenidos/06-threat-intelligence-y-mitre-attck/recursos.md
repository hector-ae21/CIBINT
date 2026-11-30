# Recursos · Threat Intelligence y MITRE ATT&CK

[Volver al tema](README.md) · [Herramientas](herramientas.md) · [Definiciones](definiciones.md)

Referencias consultadas el **30 de noviembre de 2026**. ATT&CK cambia dos veces al año: si consultas estas páginas más tarde, anota la versión que veas. Ninguna lectura exige visitar infraestructura de atacantes ni descargar muestras.

## MITRE ATT&CK

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| MITRE, [ATT&CK](https://attack.mitre.org/) y [matriz Enterprise](https://attack.mitre.org/matrices/enterprise/) | Estructura general | Localizar tácticas y técnicas |
| MITRE, [Getting Started](https://attack.mitre.org/resources/getting-started/) | Primeros pasos con el marco | Entender para qué se utiliza |
| MITRE, [tácticas de Enterprise](https://attack.mitre.org/tactics/enterprise/) | Las 15 tácticas y sus identificadores | Elegir táctica según el objetivo |
| MITRE, [versiones de ATT&CK](https://attack.mitre.org/resources/versions/) | Historial de versiones | Registrar la versión consultada y consultar versiones anteriores |
| MITRE, [novedades de la v19, abril de 2026](https://attack.mitre.org/resources/updates/updates-april-2026/) | División de *Defense Evasion* en *Stealth* y *Defense Impairment* | Interpretar textos anteriores a 2026 |
| MITRE, [novedades de la v18, octubre de 2025](https://attack.mitre.org/resources/updates/updates-october-2025/) | Estrategias de detección y analíticas | Entender el nuevo apartado de detección |
| MITRE, [grupos](https://attack.mitre.org/groups/) y [campañas](https://attack.mitre.org/campaigns/) | Fichas de actividad y nombres asociados | Perfilar actores sin mezclar proveedores |
| MITRE, [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/) y [guía de uso](https://github.com/mitre-attack/attack-navigator/blob/master/USAGE.md) | Capas, puntuaciones y comparación | Prácticas 4 y 5 |
| MITRE, [attack-stix-data](https://github.com/mitre-attack/attack-stix-data) | ATT&CK en STIX 2.1 | Automatización en el Tema 8 |
| CISA, [Best Practices for MITRE ATT&CK Mapping](https://www.cisa.gov/news-events/news/best-practices-mitre-attckr-mapping) | Procedimiento de mapeo y errores habituales | Práctica 3 |

### Técnicas utilizadas en Operación Marea

| Técnica | Táctica en la v20.1 |
|---|---|
| [T1583.001 · Acquire Infrastructure: Domains](https://attack.mitre.org/techniques/T1583/001/) | Resource Development |
| [T1566.002 · Phishing: Spearphishing Link](https://attack.mitre.org/techniques/T1566/002/) | Initial Access |
| [T1204.001 · User Execution: Malicious Link](https://attack.mitre.org/techniques/T1204/001/) y [T1204.002 · Malicious File](https://attack.mitre.org/techniques/T1204/002/) | Execution |
| [T1059.001 · Command and Scripting Interpreter: PowerShell](https://attack.mitre.org/techniques/T1059/001/) | Execution |
| [T1555.003 · Credentials from Password Stores: Credentials from Web Browsers](https://attack.mitre.org/techniques/T1555/003/) | Credential Access |
| [T1539 · Steal Web Session Cookie](https://attack.mitre.org/techniques/T1539/) | Credential Access |
| [T1550.004 · Use Alternate Authentication Material: Web Session Cookie](https://attack.mitre.org/techniques/T1550/004/) | Lateral Movement |
| [T1078.004 · Valid Accounts: Cloud Accounts](https://attack.mitre.org/techniques/T1078/004/) | Initial Access, Persistence, Privilege Escalation, Stealth |
| [T1071.001 · Application Layer Protocol: Web Protocols](https://attack.mitre.org/techniques/T1071/001/) | Command and Control |
| [T1564.008 · Hide Artifacts: Email Hiding Rules](https://attack.mitre.org/techniques/T1564/008/) | Stealth |
| [T1114.003 · Email Collection: Email Forwarding Rule](https://attack.mitre.org/techniques/T1114/003/) | Collection |
| [T1621 · Multi-Factor Authentication Request Generation](https://attack.mitre.org/techniques/T1621/) | Credential Access |
| [T1657 · Financial Theft](https://attack.mitre.org/techniques/T1657/) | Impact |

La tabla no es la solución del caso: reúne las técnicas que aparecen en el boletín o que conviene comparar. Decidir cuáles se observaron en Garza es el trabajo de la práctica 3.

## Modelos y conceptos

| Fuente primaria | Lectura | Aplicación |
|---|---|---|
| David Bianco, [The Pyramid of Pain](http://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html), 1 de marzo de 2013 | Niveles de la pirámide y motivación | Valorar indicadores |
| Lockheed Martin, [Cyber Kill Chain](https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html) | Siete fases de una intrusión | Comparar modelos |
| Caltagirone, Pendergast y Betz, [The Diamond Model of Intrusion Analysis](https://www.activeresponse.org/wp-content/uploads/2013/07/diamond.pdf), 2013 | Vértices del evento y pivotaje | Relacionar infraestructura, capacidad y víctima |
| OASIS, [STIX 2.1](https://docs.oasis-open.org/cti/stix/v2.1/stix-v2.1.html) y [documentación de STIX y TAXII](https://oasis-open.github.io/cti-documentation/) | Objetos, relaciones e intercambio | Entender los formatos de las plataformas |
| NIST, [SP 800-150: Guide to Cyber Threat Information Sharing](https://csrc.nist.gov/pubs/sp/800/150/final) | Objetivos y riesgos del intercambio | Decidir qué compartir |
| FIRST, [Traffic Light Protocol](https://www.first.org/tlp/) | Etiquetas y condiciones | Difusión de boletines y notas |

## Fuentes de inteligencia y plataformas

| Fuente | Qué ofrece | Precaución |
|---|---|---|
| [INCIBE-CERT, avisos](https://www.incibe.es/incibe-cert/alerta-temprana/avisos) | Avisos de seguridad en español | Leer la fecha y el alcance de cada aviso |
| [CISA, catálogo KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Vulnerabilidades con explotación conocida | No indica si un sistema concreto está afectado |
| [ENISA Threat Landscape 2025](https://www.enisa.europa.eu/publications/enisa-threat-landscape-2025) | Panorama estratégico europeo | Producto estratégico, no lista de indicadores |
| [MISP](https://www.misp-project.org/), [documentación](https://www.misp-project.org/documentation/) y [listas de advertencia](https://github.com/MISP/misp-warninglists) | Plataforma de intercambio y listas de infraestructura legítima | Respetar el TLP de cada evento |
| [OpenCTI](https://docs.opencti.io/latest/) | Grafo de conocimiento sobre STIX | Revisar los conectores activos |
| [URLhaus](https://urlhaus.abuse.ch/), [ThreatFox](https://threatfox.abuse.ch/) y [MalwareBazaar](https://bazaar.abuse.ch/) | Proyectos comunitarios de abuse.ch | No descargar muestras |
| [AlienVault OTX](https://otx.alienvault.com/) | *Pulses* comunitarios | Valorar quién creó cada *pulse* |
| [VirusTotal](https://www.virustotal.com/) y sus [condiciones de uso](https://www.virustotal.com/gui/terms-of-service) | Informes de archivos, URL, dominios y direcciones | Subir un archivo lo comparte |
| [Malpedia](https://malpedia.caad.fkie.fraunhofer.de/) | Catálogo de familias de malware con referencias | Leer las referencias originales |
| GCHQ, [CyberChef](https://gchq.github.io/CyberChef/) y [repositorio](https://github.com/gchq/CyberChef) | Transformaciones de datos en el navegador | Neutralizar y calcular huellas |

## Casos documentados

| Caso y fuente primaria | Lectura necesaria | Exclusiones |
|---|---|---|
| Mandiant, [APT1: Exposing One of China's Cyber Espionage Units](https://cloud.google.com/blog/topics/threat-intelligence/apt1-exposing-one-of-chinas-cyber-espionage-units), 18 de febrero de 2013, y ficha [G0006 de ATT&CK](https://attack.mitre.org/groups/G0006/) | Estructura del informe: perfil, atribución y anexos de indicadores | No consultar ni visitar los indicadores de los anexos |
| CISA y FBI, [AA23-320A: Scattered Spider](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a), 16 de noviembre de 2023, revisado el 29 de julio de 2025 | Comportamientos con su técnica, mitigaciones y tabla de ATT&CK | No visitar los dominios ni las direcciones del anexo |
| MITRE, [G1015 · Scattered Spider](https://attack.mitre.org/groups/G1015/) | Nombres asociados y técnicas | Fuente complementaria del aviso, no evidencia independiente de cada técnica |

Los ejercicios están en [Casos reales](casos/casos-reales.md). Estas lecturas no son evidencia de la entidad ficticia de [Operación Marea](casos/operacion-marea/README.md).
