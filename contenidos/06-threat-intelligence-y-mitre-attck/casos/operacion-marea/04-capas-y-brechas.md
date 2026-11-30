# Marea · Capas, comparación y brechas

**Cuándo hacerlo:** después de [ATT&CK Navigator: capas y comparación](../../README.md#attck-navigator-capas-y-comparación).

[Situación y materiales](README.md#situación) · [Definiciones](../../definiciones.md)

## Objeto de la práctica

Representar en ATT&CK Navigator lo observado en Garza, compararlo con la capa del boletín e identificar qué detecciones y mitigaciones conviene revisar primero. Se utilizan [capa-boletin.json](datos/capa-boletin.json), la tabla de mapeo de la práctica 3 y la versión web de [ATT&CK Navigator](https://mitre-attack.github.io/attack-navigator/).

La capa se carga en el navegador desde el propio equipo. Navigator funciona en el navegador y no necesita cuenta. Aun así, no se cargan en una instancia pública capas con datos reales de una organización: en un trabajo profesional se utiliza una instalación propia.

## Ejemplo resuelto

| Técnica | Capa del boletín | Capa de Garza | Lectura |
|---|---|---|---|
| T1621 | Puntuación 1 | Sin anotar | Descrita en una entidad del boletín. En Garza no hay evidencia y la búsqueda MAR-O11 cubre desde el 1 de noviembre. Se vigila, pero no se presenta como técnica observada |

## Trabajo

### 1. Construir la capa de Garza

1. Abre Navigator, elige **Open Existing Layer** y carga `capa-boletin.json` para ver su estructura.
2. Crea una capa nueva de **Enterprise** con el nombre `MAR - Observado en Garza`.
3. Anota solo las técnicas observadas en la práctica 3. Usa la puntuación **2** para observado en Garza y **1** para inferido. Escribe en el comentario el identificador MAR del evento.
4. Exporta la capa en JSON como `capa-garza.json` y consérvala con el registro.

Si no puedes utilizar Navigator, construye el archivo con un editor a partir de la estructura de `capa-boletin.json` y valida que el JSON se abre sin errores. Registra cuál de las dos formas utilizaste.

### 2. Comparar

| Técnica | En el boletín | En Garza | Qué significa la diferencia | Pregunta pendiente |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |

Explica al menos una técnica que esté en Garza y no en el boletín, o justifica que no hay ninguna. Explica también una técnica del boletín que falte en Garza.

### 3. Detección y mitigación

Para cuatro técnicas observadas, consulta en su página oficial las mitigaciones y la orientación de detección. Relaciónalas con lo que ocurrió:

| Técnica | Evento | ¿Hubo detección? | ¿Hubo bloqueo o respuesta? | Mitigación de ATT&CK aplicable | Medida concreta para Garza y responsable |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### 4. Preguntas

1. Una técnica pintada en la capa, ¿significa que Garza la detecta? ¿Qué capa adicional haría falta para hablar de cobertura?
2. ¿Por qué no se suman las puntuaciones de ambas capas para obtener una «prioridad»?
3. MAR-O03 generó una alerta de severidad media que nadie bloqueó. ¿Es una brecha de detección o de respuesta?
4. ¿Qué mitigación protege a la vez frente a MAR-O06 y MAR-O07?

## Resultado

Conserva `capa-garza.json`, la tabla de comparación y la de mitigaciones en el [registro](registro-practica.md). Las prioridades deben terminar en una medida que un equipo concreto pueda aplicar y comprobar.

**Al terminar:** [continuar el Tema 6: Perfilado de actores y atribución](../../README.md#perfilado-de-actores-y-atribución).
