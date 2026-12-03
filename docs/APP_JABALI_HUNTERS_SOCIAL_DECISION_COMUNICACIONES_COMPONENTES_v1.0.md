# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE COMUNICACIONES ENTRE COMPONENTES

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Apartado:** Paso 3 — Comunicaciones entre componentes  
**Versión:** 1.0  
**Estado:** APROBADA

## 1. Decisión aprobada

Se aprueba el modelo de comunicaciones entre frontend, backend y servicios externos, con consultas directas protegidas, operaciones sensibles mediadas por backend, reintentos seguros e identificación de operaciones relevantes.

## 2. React ↔ Supabase

Se establecen dos vías:

### 2.1 Consultas directas protegidas por RLS
Podrán utilizarse para operaciones habituales, siempre sujetas a políticas RLS:
- Consultar el propio perfil.
- Consultar publicaciones visibles.
- Consultar comentarios y reacciones.
- Consultar grupos y álbumes autorizados.
- Consultar notificaciones.
- Consultar conversaciones propias.

RLS deberá proteger los datos en el servidor; ocultar elementos en la interfaz no constituye control de acceso.

### 2.2 Supabase Edge Functions
Se utilizarán para operaciones sensibles o que requieran coordinación:
- Solicitudes y activaciones de membresía.
- Asignación y recuperación de números de socio.
- Operaciones administrativas.
- Generación de autorizaciones multimedia.
- Envío de comunicaciones.
- Procesos que coordinen varios servicios.

## 3. Supabase ↔ Stripe

- Supabase solicitará la creación de sesiones de pago mediante backend.
- Stripe notificará resultados mediante webhooks firmados.
- El webhook verificará la firma, identificará el evento, comprobará si ya fue procesado, registrará el resultado y actualizará la membresía cuando corresponda.
- Los reintentos deberán ser seguros e idempotentes.
- La página de retorno de Stripe no será fuente de confirmación del pago.

## 4. Supabase ↔ Cloudflare R2

Toda operación multimedia requerirá autorización previa.

### 4.1 Subida
1. El usuario solicita subir una fotografía o vídeo.
2. Supabase comprueba identidad, permisos y límites.
3. Una Edge Function autoriza temporalmente la subida a R2.
4. R2 recibe el archivo en cuarentena.
5. El archivo se valida, procesa y registra.
6. Solo entonces queda disponible conforme a los permisos aprobados.

### 4.2 Descarga
El backend comprobará los permisos antes de emitir una autorización temporal para descargar o visualizar el archivo.

## 5. Servicios complementarios

| Servicio | Comunicación prevista |
|---|---|
| Correo transaccional | Supabase Edge Functions |
| JH TV | Enlaces o integración externa |
| Cloudflare Pages | Despliegue desde GitHub |
| IONOS | DNS del subdominio |
| Copias de seguridad | Procesos independientes y coordinados |

Los proveedores de correo y vídeo no quedan seleccionados por esta decisión.

## 6. Errores, reintentos y trazabilidad

Se aprueban los siguientes principios:
- Los pagos no se procesarán dos veces por eventos duplicados.
- Las subidas interrumpidas podrán reintentarse.
- Los errores temporales no producirán pérdidas silenciosas.
- Las operaciones administrativas importantes quedarán registradas.
- Los registros no almacenarán contraseñas, secretos ni contenido privado innecesario.
- Las operaciones críticas tendrán identificadores para seguir su recorrido.
- Los procesos que no puedan completarse quedarán identificados para revisión.

## 7. Límites de esta aprobación

Esta decisión es de arquitectura. No autoriza programación, configuración, creación de servicios, despliegues, cambios DNS ni contratación. Los protocolos concretos, endpoints, esquemas de eventos, políticas RLS, claves, tiempos de expiración, mecanismos de reintento y formatos de registro se especificarán en etapas técnicas posteriores.
