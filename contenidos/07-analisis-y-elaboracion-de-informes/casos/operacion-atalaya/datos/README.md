# Operación Atalaya · Diccionario de datos

[Situación del caso](../README.md#situación) · [Volver al Tema 7](../../../README.md)

Todos los datos son ficticios. Mirto Ingeniería, Nexo Gestión Documental, Obras Lera, el nombre «Cobalto», las cuentas y los documentos son datos de prueba. Las direcciones IP pertenecen a los rangos reservados para documentación de la [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737) y los dominios `.example` no se consultan.

## Archivos y unidades

| Archivo | Unidad | Campos principales |
|---|---|---|
| [fuentes.csv](fuentes.csv) | Ficha de fuente ATA-F | Tipo, acceso, fecha del documento, origen de la afirmación, contenido, uso permitido y limitación |
| [evidencias.csv](evidencias.csv) | Evidencia ATA-E | Descripción en una línea, fuente, fecha de referencia, tipo y dependencia |
| [hipotesis.csv](hipotesis.csv) | Hipótesis ATA-H | Enunciado de partida para la matriz ACH |
| [documentos.csv](documentos.csv) | Documento ATA-D del proyecto Ribera | Tipo, fecha de versión, presencia en la publicación, en la plataforma de contratación y en la brecha de 2024, marca de agua visible |
| [descargas.csv](descargas.csv) | Registro ATA-L de la extranet | Fecha y hora UTC, cuenta, IP de origen, documento y resultado |
| [cronologia.csv](cronologia.csv) | Hito ATA-C | Fecha UTC, precisión, evento y fuente |

## Tipos de evidencia

- `dato_interno`: información de un sistema o equipo de Mirto autorizado para el encargo.
- `afirmacion_atribuida`: lo que dice un emisor externo. Se cita como afirmación suya, no como hecho.
- `documento_publico`: publicación accesible sin autorización especial, simulada para el caso.
- `informacion_pendiente`: dato que falta y que alguien identificado podría aportar.

La columna `depende_de` indica si la evidencia se apoya en otra fuente. ATA-E04 y ATA-E05 se elaboran por el equipo de Mirto, pero a partir de los títulos y capturas que entregó el proveedor ATA-F02: si esas capturas no fueran fieles, ambas evidencias perderían valor.

## Documentos y marca de agua

Desde el 3 de febrero de 2025 la extranet añade a cada archivo descargado una marca visible con la cuenta y la fecha de descarga. Por eso el archivo publicado no puede compararse por huella con la versión guardada en la extranet: la marca modifica el archivo. El equipo de documentación comparó **código de documento y número de versión**.

ATA-D13 y ATA-D14 se descargaron en la serie del 14 de noviembre, pero no aparecen en la publicación. `no_consta` en la marca de agua significa que no hay captura de esos documentos, no que carezcan de marca.

## Fechas y alcance

Todas las horas están en UTC según declara sistemas. La columna `precision` de la cronología indica si la hora es real (`minuto`) o solo sirve para ordenar (`dia`, con `00:00:00Z` o `12:00:00Z`). El corte de información es el **20 de noviembre de 2026 a las 12:00 UTC**.

El registro de descargas cubre solo la extranet del proyecto Ribera entre el 1 y el 19 de noviembre de 2026. El informe de identidades cubre las cuentas de Mirto en la extranet y en el gestor documental interno, no dispositivos personales ni otras vías de copia.

Los CSV usan UTF-8, finales de línea LF, sin tildes en los valores y sin comas dentro de las celdas.

[Volver al caso](../README.md) · [Registro de práctica](../registro-practica.md)
