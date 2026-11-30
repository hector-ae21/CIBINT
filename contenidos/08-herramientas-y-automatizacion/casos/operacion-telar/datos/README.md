# Operación Telar · Diccionario de datos

[Situación del caso](../README.md#situación) · [Volver al Tema 8](../../../README.md)

Todos los datos son ficticios. Los dominios terminan en `.example` y las direcciones IPv4 pertenecen a los intervalos reservados para documentación. La huella SHA-256 del caso se calculó sobre un texto inventado y no corresponde a ningún archivo malicioso.

## Archivos y unidades

| Archivo | Unidad | Campos principales |
|---|---|---|
| [fuentes.csv](fuentes.csv) | Ficha de fuente TEL-F | Nombre, tipo, acceso, fecha del documento, condiciones y limitación |
| [feed-comunitario.csv](feed-comunitario.csv) | Registro del feed TEL-FC | Tipo, valor tal como llega, primera y última vez vistos, etiqueta y origen declarado |
| [informe-sectorial.json](informe-sectorial.json) | Indicador del informe TEL-IS | Tipo, valor neutralizado, periodo observado por el emisor y contexto |
| [alertas-internas.csv](alertas-internas.csv) | Alerta del SOC TEL-A | Fecha, sistema, tipo de indicador, valor, equipo y acción |
| [contexto-infraestructura.csv](contexto-infraestructura.csv) | Entrada de contexto TEL-X | Tipo, valor, categoría, motivo y fecha de revisión |

Un registro del feed o del informe no equivale a un indicador único: el mismo valor puede aparecer varias veces y con formatos distintos. Una alerta no equivale a un equipo comprometido: registra que un sistema vio el valor y qué hizo con él.

## Campos que requieren atención

- `valor` del feed se conserva **tal como llega**, con mayúsculas y espacios. No se corrige a mano: la normalización es parte del ejercicio.
- `origen` del feed indica `propio` cuando el feed declara una observación propia, o el identificador de otra fuente cuando declara haberla copiado. Es una declaración de la fuente, no una comprobación.
- `valor` del informe está neutralizado (`[.]`, `hxxp`). La forma original solo se restaura en memoria.
- `observado_desde_utc` y `observado_hasta_utc` del informe son el periodo en que el **emisor** vio el indicador, no la duración real de la campaña.
- `accion` de las alertas (`permitido`, `bloqueado`, `entregado_con_aviso`) describe lo que hizo el sistema, no si el equipo resultó afectado.
- `categoria` del contexto distingue `infraestructura_compartida`, `servicio_legitimo` y `dominio_propio`. La lista es breve y se revisó el 20 de noviembre de 2026; no es un inventario completo.
- `tecnicas_mencionadas` del informe recoge técnicas de ATT&CK que atribuye el emisor. No se han contrastado con evidencia de Sauce.

## Formato

Los archivos usan UTF-8 y finales de línea LF. Los CSV no contienen comas dentro de las celdas; el script del caso utiliza ese formato sencillo. Las fechas están en UTC con formato ISO 8601. El corte del caso es el 27 de noviembre de 2026 a las 12:00 UTC.

El registro TEL-FC08 contiene deliberadamente una dirección imposible. La comprobación del paquete lo admite como dato de entrada; el script lo aparta al normalizar.

[Volver al caso](../README.md) · [Registro de práctica](../registro-practica.md)
