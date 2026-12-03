# APP JABALÍ HUNTERS SOCIAL — ESTRATEGIA DE DESPLIEGUE v1.0

- Proyecto: Peña Jabalí Hunters — Web y Aplicación
- Fecha de aprobación: 03/12/2026
- Repositorio: `kamadasran-png/pena-jabali-hunters`
- Rama de producción: `main`
- Estado: **APROBADA**

## 1. Decisión aprobada

La aplicación Jabalí Hunters Social utilizará un proceso de despliegue separado en tres etapas:

1. Desarrollo.
2. Pruebas y revisión.
3. Producción.

La finalidad es comprobar cada cambio antes de publicarlo y mantener aislada la web comercial.

## 2. Ramas y entornos

### Desarrollo

- Rama prevista: `desarrollo`.
- En esta rama se realizarán los cambios de programación.
- Cloudflare Pages podrá generar versiones de previsualización para revisar los cambios antes de integrarlos.

### Pruebas y revisión

- Las versiones de previsualización se utilizarán para comprobar diseño, funcionamiento, adaptación móvil, errores y seguridad.
- Ningún cambio se considerará listo para producción hasta completar su revisión y recibir aprobación.

### Producción

- Rama de producción: `main`.
- Solo los cambios revisados y aprobados se integrarán en `main`.
- La publicación de producción se realizará mediante Cloudflare Pages una vez configurado y autorizado el despliegue.

## 3. Separación de la web comercial

- El proyecto de Cloudflare Pages tendrá como raíz de construcción la carpeta `app/`.
- La configuración prevista será `npm run build` como comando de construcción y `dist` como directorio de salida, sujetos a verificación cuando exista el código ejecutable.
- Las compilaciones de la aplicación se limitarán, cuando la configuración del proveedor lo permita, a cambios relevantes dentro de `app/`.
- Los cambios en `web/`, documentación u otras carpetas no deberán provocar despliegues de la aplicación.
- La web comercial continuará con su flujo actual de GitHub Pages, independiente de Cloudflare Pages.

## 4. Control de cambios

- No se publicarán cambios de desarrollo directamente en producción.
- Toda versión candidata deberá revisarse antes de integrarse en `main`.
- Los errores detectados durante la revisión se corregirán en desarrollo y volverán a probarse.
- La aprobación de esta estrategia no implica que las ramas, reglas de protección o integraciones ya estén creadas o configuradas.

## 5. Alcance y límites de la aprobación

Esta decisión aprueba el procedimiento de despliegue y control de versiones. **No autoriza todavía**:

- crear la rama `desarrollo`;
- modificar reglas de protección de ramas;
- conectar GitHub con Cloudflare;
- crear o configurar proyectos en Cloudflare;
- configurar compilaciones o filtros de rutas;
- modificar DNS;
- desplegar la aplicación;
- cambiar la web comercial;
- contratar servicios o activar opciones de pago.

Cada operación técnica se analizará y aprobará por separado antes de ejecutarse.

## 6. Criterio de continuidad

La web comercial seguirá funcionando mediante su sistema actual. El despliegue de Jabalí Hunters Social se mantendrá independiente, limitado a `app/` y sujeto a revisión antes de cada publicación de producción.

**DECISIÓN APP 1.4.3: CERRADA Y APROBADA.**
