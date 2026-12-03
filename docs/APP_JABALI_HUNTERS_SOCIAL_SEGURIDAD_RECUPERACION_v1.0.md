# APP JABALÍ HUNTERS SOCIAL — SEGURIDAD Y RECUPERACIÓN DEL DESPLIEGUE v1.0

- Proyecto: Peña Jabalí Hunters — Web y Aplicación
- Fecha de aprobación: 03/12/2026
- Repositorio: `kamadasran-png/pena-jabali-hunters`
- Rama de producción: `main`
- Estado: **APROBADA**

## 1. Objetivo

Establecer un procedimiento de protección y recuperación para el frontend de Jabalí Hunters Social, evitando que una publicación defectuosa comprometa la versión estable o afecte a la web comercial.

## 2. Recuperación del frontend

- Cloudflare Pages será el mecanismo previsto para recuperar una publicación anterior que haya compilado correctamente.
- Ante un fallo en producción, se identificará la última versión estable y se valorará la recuperación inmediata a dicha publicación.
- Tras recuperar la versión, se investigará y corregirá el defecto en desarrollo.
- La recuperación no sustituye la investigación de la causa del fallo.

## 3. Historial y conservación del código

- GitHub será el historial principal del código fuente.
- Cada versión estable deberá poder identificarse mediante su commit.
- Antes de publicar cambios importantes se registrará la referencia de la versión estable anterior.
- No se dependerá exclusivamente del historial de publicaciones de Cloudflare como copia permanente del código.

## 4. Protección de producción

- La rama `main` deberá protegerse frente a cambios directos no revisados.
- Los cambios se integrarán mediante un procedimiento de revisión y aprobación.
- No se publicarán cambios de desarrollo directamente en producción.
- Antes de publicar se comprobará la versión de previsualización.
- La recuperación de producción se realizará de forma deliberada, documentada y autorizada.

La aprobación de este protocolo no significa que las reglas de protección o integraciones ya estén configuradas.

## 5. Separación entre código y datos

La recuperación del frontend no recupera automáticamente los datos almacenados en Supabase.

Por tanto:
- El código fuente y los datos tendrán procedimientos de conservación y recuperación independientes.
- Las copias de seguridad de base de datos se definirán en el apartado técnico correspondiente.
- No se ejecutarán cambios destructivos sobre datos sin un procedimiento de recuperación comprobado.
- Las credenciales y claves privadas no se incorporarán al repositorio.

## 6. Gestión de incidencias

### Fallo durante la compilación

La versión que no compile correctamente no se publicará.

### Error durante las pruebas

El cambio volverá a desarrollo para su corrección y repetición de pruebas.

### Error después de publicar

Se valorará recuperar la última publicación estable de Cloudflare Pages, documentando la incidencia y la recuperación.

### Incidencia grave

Se detendrán nuevas publicaciones hasta identificar el problema y acordar la solución.

### Pérdida o corrupción de datos

Se aplicará el procedimiento específico de recuperación de Supabase, que deberá definirse y probarse antes de poner en producción datos relevantes.

## 7. Separación de la web comercial

La web comercial seguirá utilizando su publicación actual mediante GitHub Pages. No formará parte de las operaciones de recuperación de Cloudflare Pages para la aplicación.

## 8. Alcance y límites de la aprobación

Esta decisión aprueba el protocolo. **No autoriza todavía**:

- modificar reglas de protección en GitHub;
- configurar integraciones o despliegues en Cloudflare;
- realizar publicaciones o recuperaciones;
- modificar DNS;
- ejecutar cambios sobre la base de datos;
- contratar servicios o activar opciones de pago;
- modificar la web comercial.

Cada operación técnica deberá analizarse y aprobarse por separado.

**DECISIÓN APP 1.4.4: CERRADA Y APROBADA.**
