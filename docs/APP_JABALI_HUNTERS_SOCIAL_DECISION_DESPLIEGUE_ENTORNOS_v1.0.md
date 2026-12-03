# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE DESPLIEGUE Y ENTORNOS

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Apartado:** Paso 6 — Arquitectura de despliegue y entornos de trabajo  
**Versión:** 1.0  
**Estado:** APROBADA

## 1. Decisión aprobada

Se aprueba una arquitectura de trabajo con tres niveles: desarrollo, previsualización y producción. Los cambios deberán revisarse y aprobarse expresamente antes de incorporarse a producción.

## 2. Entornos

### 2.1 Desarrollo
- Rama de trabajo prevista: `desarrollo`.
- Código en construcción y pruebas iniciales.
- Cambios no autorizados para producción.

### 2.2 Previsualización
- Despliegues de revisión.
- Pruebas funcionales, visuales y de seguridad.
- Revisión previa a la publicación.
- No se utilizará para operar con usuarios reales.

### 2.3 Producción
- Rama principal: `main`.
- Versión estable y servicio público.
- Datos y usuarios reales.
- Solo recibirá cambios revisados y expresamente autorizados.

## 3. Separación de datos y credenciales

Cada entorno tendrá credenciales y configuración diferenciadas.

| Elemento | Desarrollo | Previsualización | Producción |
|---|---|---|---|
| Frontend | Desarrollo | Pruebas | Público |
| Supabase | Proyecto de pruebas | Proyecto de pruebas | Proyecto real |
| Stripe | Modo de prueba | Modo de prueba | Modo real |
| R2 | Almacenamiento de pruebas | Almacenamiento de pruebas | Archivos reales |
| Usuarios | Ficticios | De prueba | Reales |

No se utilizarán datos personales reales de socios en desarrollo o pruebas salvo necesidad justificada y procedimiento de protección adecuado.

La asignación definitiva de proyectos, cuentas, buckets y credenciales se resolverá en etapas posteriores.

## 4. Flujo de publicación

1. Desarrollo del cambio en la rama `desarrollo`.
2. Generación de una previsualización.
3. Pruebas funcionales y de seguridad.
4. Revisión y aprobación expresa del cambio.
5. Integración en `main` mediante el procedimiento autorizado.
6. Despliegue de producción y comprobación posterior.

Ningún cambio pasará automáticamente a producción por el mero hecho de estar terminado.

## 5. Protección de la web comercial

- La web comercial continuará en GitHub Pages.
- Su workflow `pages.yml` no se modificará para desplegar la aplicación.
- El código de la aplicación permanecerá en `app/`.
- Cloudflare Pages publicará exclusivamente la aplicación.
- No se modificarán registros DNS de la web ni del correo.
- El subdominio `app.cazadordejabalies.com` seguirá siendo independiente.

## 6. Recuperación ante errores

- Versiones estables identificadas mediante commits.
- Historial de cambios.
- Protección de la rama principal.
- Posibilidad de revertir una versión defectuosa.
- Copias independientes de datos y archivos.
- Verificación de la aplicación después de cada publicación.

La reversión del frontend no revierte automáticamente cambios en la base de datos. Las migraciones y modificaciones de datos requerirán su propio procedimiento de recuperación.

## 7. Condiciones para publicar

Antes de permitir una versión en producción deberá superar:
1. Pruebas funcionales.
2. Pruebas de permisos y privacidad.
3. Pruebas de pagos en entorno de prueba.
4. Pruebas de subida y descarga multimedia.
5. Comprobación de errores y registros.
6. Revisión de secretos y credenciales.
7. Aprobación expresa del responsable del proyecto.

## 8. Límites de esta aprobación

Esta decisión es de arquitectura. No autoriza crear ramas, proyectos o configuraciones externas; modificar workflows; configurar Cloudflare, Supabase, Stripe, R2 o DNS; desplegar; contratar servicios ni modificar la web comercial.
