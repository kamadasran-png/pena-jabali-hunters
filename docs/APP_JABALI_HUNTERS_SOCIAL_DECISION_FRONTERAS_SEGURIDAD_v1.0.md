# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE FRONTERAS DE RESPONSABILIDAD Y SEGURIDAD

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Apartado:** Paso 2 — Fronteras de responsabilidad y seguridad  
**Versión:** 1.0  
**Estado:** APROBADA

## 1. Decisión aprobada

Se aprueba la separación de responsabilidades entre frontend, backend y servicios externos. La aplicación no confiará en datos, roles o permisos declarados únicamente por el navegador. Las operaciones sensibles deberán validarse y ejecutarse en el servidor, aplicando el principio de mínimo privilegio.

## 2. Frontend — React, TypeScript y Vite

El frontend podrá:
- Presentar perfiles, publicaciones, grupos y álbumes.
- Permitir registro, inicio y cierre de sesión.
- Enviar solicitudes de membresía.
- Mostrar estados de pago y condición de socio.
- Solicitar operaciones de subida multimedia mediante autorizaciones temporales.
- Mostrar notificaciones y conversaciones a las que el usuario esté autorizado.
- Solicitar operaciones al backend.

El frontend no será autoridad para determinar por sí solo la condición de socio, los roles administrativos ni los permisos de acceso a contenidos privados.

## 3. Backend — Supabase

Supabase será la autoridad central sobre identidad, datos y permisos. Le corresponderá:
- Verificar identidades y sesiones.
- Aplicar las políticas RLS.
- Consultar y modificar datos según los permisos.
- Comprobar la condición de socio.
- Controlar solicitudes y renovaciones de membresía.
- Registrar operaciones relevantes.
- Gestionar las autorizaciones para archivos multimedia.

## 4. Edge Functions — Operaciones sensibles

Las siguientes operaciones deberán pasar por funciones de backend:
- Activación de membresías a partir de webhooks Stripe verificados.
- Procesamiento de renovaciones.
- Asignación y recuperación de números de socio.
- Generación de autorizaciones temporales para R2.
- Validación y procesamiento de archivos multimedia.
- Operaciones administrativas.
- Accesos excepcionales sujetos a auditoría.
- Envío de comunicaciones sensibles.

## 5. Stripe — Pagos de membresía

Stripe no activará directamente una membresía por el mero retorno del usuario a la aplicación tras pagar. El flujo aprobado es:
1. Solicitud de pago.
2. Procesamiento en Stripe.
3. Notificación firmada a una Edge Function.
4. Verificación del evento.
5. Control de duplicados e idempotencia.
6. Registro del pago.
7. Activación de la membresía.

Los pagos sociales de la aplicación permanecerán separados de los pagos comerciales de la web.

## 6. R2 — Archivos multimedia

- Los archivos permanecerán privados.
- Supabase controlará la autorización.
- Las Edge Functions emitirán permisos temporales.
- Los archivos pasarán por cuarentena y validación antes de publicarse.
- Las descargas utilizarán autorizaciones temporales.
- Las credenciales y operaciones privilegiadas permanecerán exclusivamente en el backend.

## 7. Principio general de seguridad

El frontend solicita; Supabase comprueba; las Edge Functions ejecutan las operaciones sensibles; Stripe procesa los pagos; R2 almacena los archivos. El sistema registra las operaciones que requieren trazabilidad.

Ninguna operación sensible confiará exclusivamente en datos enviados por el navegador. Los permisos se comprobarán en el servidor y se aplicará el principio de mínimo privilegio.

## 8. Límites de esta aprobación

Esta decisión es de arquitectura y no autoriza programación, configuración, creación de servicios, despliegues, cambios DNS ni contratación. Los detalles de implementación —políticas RLS concretas, endpoints, secretos, duración de autorizaciones, validadores y registros— deberán especificarse en sus apartados técnicos correspondientes.
