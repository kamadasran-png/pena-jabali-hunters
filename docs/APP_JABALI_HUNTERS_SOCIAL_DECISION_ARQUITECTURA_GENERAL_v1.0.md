# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE ARQUITECTURA GENERAL

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Versión:** 1.0  
**Estado:** APROBADA  
**Alcance:** Estructura general de referencia; no constituye autorización de implementación, contratación o configuración.

## 1. Decisión aprobada

Se aprueba la siguiente estructura general para la aplicación Jabalí Hunters Social:

1. **Interfaz:** React + TypeScript + Vite, con alojamiento frontend previsto en Cloudflare Pages.
2. **Identidad y datos:** Supabase Auth y PostgreSQL.
3. **Seguridad y lógica:** Row Level Security (RLS) y Supabase Edge Functions.
4. **Pagos de membresía:** Stripe, con confirmación mediante webhook firmado, verificado e idempotente.
5. **Multimedia social:** Cloudflare R2, con objetos privados y autorización gestionada desde Supabase.
6. **Servicios complementarios:** servicio de correo transaccional, plataforma externa para JH TV y copias de seguridad independientes.

## 2. Dominio y separación de proyectos

- El subdominio aprobado para la aplicación es `app.cazadordejabalies.com`.
- IONOS continuará como proveedor DNS.
- La web comercial seguirá alojada en GitHub Pages y permanecerá independiente.
- Esta decisión no autoriza cambios DNS, despliegues ni modificaciones en la web comercial.

## 3. Circuitos generales

### 3.1 Registro y acceso
Supabase Auth gestiona identidad y sesión. PostgreSQL conserva perfiles y situación de membresía. RLS limita el acceso a los datos según identidad, permisos y contexto.

### 3.2 Solicitud y activación de membresía
El usuario solicita el alta; administración valida la solicitud; Stripe procesa el pago; una Edge Function recibe y verifica el webhook firmado, aplica idempotencia y activa la membresía. El sistema asigna o recupera el número de socio conforme a las decisiones aprobadas y permite generar el carnet digital.

### 3.3 Multimedia social
Supabase comprueba identidad y permisos. Las Edge Functions autorizan temporalmente operaciones en R2. Los archivos permanecen privados, pasan por cuarentena y validación y solo se publican tras superar los controles. La autorización de acceso se comprueba antes de facilitar la descarga o visualización.

### 3.4 Copias y recuperación
Supabase y R2 requieren copias independientes y una recuperación coordinada para mantener la correspondencia entre registros y archivos. Se conservan los objetivos aprobados: RPO máximo de 24 horas y RTO máximo de 48 horas.

## 4. Responsabilidades por componente

| Componente | Responsabilidad |
|---|---|
| `app/` | Código fuente de la aplicación social |
| Cloudflare Pages | Publicación del frontend |
| Supabase Auth | Identidad y sesiones |
| PostgreSQL | Datos y relaciones |
| RLS | Control de acceso a los datos |
| Edge Functions | Operaciones sensibles e integración entre servicios |
| Stripe | Cobros de membresía social |
| Cloudflare R2 | Almacenamiento privado de archivos multimedia |
| Servicio de correo | Confirmaciones y notificaciones |
| Plataforma externa JH TV | Vídeo editorial |
| Copias independientes | Recuperación de datos y archivos |

## 5. Principio de seguridad

El navegador no contendrá credenciales privilegiadas de Supabase, Stripe o R2. Las operaciones sensibles se ejecutarán en el backend mediante mecanismos controlados. La autorización de acceso a datos y archivos no dependerá únicamente de ocultar elementos en la interfaz.

## 6. Cuestiones expresamente abiertas

Esta aprobación no selecciona ni configura:
- Región, proyecto y plan de Supabase.
- Proyecto y configuración efectiva de Cloudflare Pages.
- Cuenta, buckets, políticas y configuración de R2.
- Servicio de correo transaccional.
- Plataforma externa de JH TV.
- Método, proveedor y ubicación de las copias de seguridad.
- Esquema SQL, políticas RLS detalladas, funciones, claves, secretos, tiempos de expiración, caché y procedimientos operativos.
- DNS, HTTPS, despliegues, protección de ramas y credenciales.

Estas cuestiones se tratarán en los apartados correspondientes de la fase 1.7. No se presume que ningún servicio esté ya configurado.

## 7. Límites de la aprobación

La aprobación es exclusivamente conceptual y documental. No autoriza:
- Programar ni modificar código.
- Crear proyectos, cuentas, buckets o servicios.
- Contratar planes o incurrir en gastos.
- Configurar DNS, HTTPS, claves, webhooks o despliegues.
- Modificar la web comercial o sus sistemas de pago.

## 8. Registro de aprobación

El usuario aprobó expresamente la estructura general de arquitectura presentada en APP 1.7.2. Esta decisión sirve como referencia para continuar la consolidación técnica y revisar sus dependencias y cuestiones pendientes.
