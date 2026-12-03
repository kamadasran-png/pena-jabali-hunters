# JABALÍ HUNTERS SOCIAL
## Arquitectura técnica — Decisión aprobada
**Versión:** 1.0  
**Proyecto:** WEB Y APP PEÑA JABALÍ HUNTERS  
**Aplicación:** Jabalí Hunters Social  
**Estado:** Arquitectura base aprobada por el titular del proyecto  
**Alcance:** APP 1.2 — Arquitectura técnica

---

## 1. Objeto

Este documento registra la arquitectura tecnológica base aprobada para Jabalí Hunters Social. No constituye autorización para contratar servicios, incurrir en gastos, desplegar infraestructura ni iniciar la programación.

La aplicación será un entorno social complementario a la web oficial de Peña Jabalí Hunters. No sustituirá las funciones comerciales, informativas ni administrativas de la web.

## 2. Arquitectura aprobada

| Capa | Tecnología | Responsabilidad |
|---|---|---|
| Interfaz de aplicación | React | Construcción de la interfaz y componentes |
| Lenguaje | TypeScript | Tipado y mantenibilidad del código |
| Herramienta de construcción | Vite | Desarrollo local y generación de compilación |
| Backend y plataforma de datos | Supabase | Servicios backend integrados |
| Base de datos | PostgreSQL, mediante Supabase | Datos relacionales de la comunidad |
| Autenticación | Supabase Auth | Identidad, sesiones y acceso |
| Seguridad de datos | Row Level Security (RLS) | Aplicación de políticas de acceso a los datos |
| Tiempo real | Supabase Realtime | Funciones que requieran actualización en tiempo real |
| Funciones de servidor | Supabase Edge Functions | Operaciones protegidas e integraciones |
| Pagos | Stripe | Cobro de cuotas y renovaciones manuales |

## 3. Criterios de diseño

La arquitectura deberá:

- Mantener separados los datos públicos, privados y administrativos.
- Aplicar el principio de mínimo privilegio.
- Verificar los permisos en el servidor y en la base de datos, no únicamente en la interfaz.
- No exponer claves secretas ni credenciales privilegiadas en el código cliente.
- Confirmar los pagos mediante comunicación servidor a servidor y eventos verificados; nunca activar una membresía por la mera vuelta del navegador desde el proveedor de pago.
- Mantener trazabilidad de las operaciones sensibles de membresía y moderación.
- Permitir evolución modular sin reconstruir innecesariamente la aplicación.
- Respetar las decisiones funcionales aprobadas en el documento de arquitectura funcional v1.0.

## 4. Decisiones expresamente reservadas

La aprobación de esta arquitectura base no decide todavía:

- Proveedor, modalidad ni configuración de alojamiento de la aplicación.
- Dominio o subdominio definitivo.
- Región geográfica del proyecto Supabase.
- Plan comercial de Supabase y momento de contratación.
- Diseño detallado del esquema de base de datos.
- Modelo completo de roles, permisos y políticas RLS.
- Configuración definitiva de Stripe, webhooks, impuestos y facturación.
- Almacenamiento multimedia, límites, formatos y política de conservación.
- Proveedor de correo transaccional.
- Alojamiento y distribución de vídeo.
- Política de copias de seguridad y recuperación, más allá de los requisitos que se definirán en su apartado.
- Servicios secundarios y sus costes.

Estas cuestiones se resolverán en los apartados correspondientes de FASE APP 1. No se presumirá la contratación de ningún servicio.

## 5. Relación con el repositorio

El código de la aplicación se desarrollará en la carpeta `app/` del repositorio:

`kamadasran-png/pena-jabali-hunters`

La web comercial existente permanecerá en su entorno `web/` y no se modificará como consecuencia de esta decisión.

## 6. Estado de ejecución

La arquitectura tecnológica queda aprobada como decisión de diseño. A la fecha de aprobación:

- No se han contratado servicios por efecto de este documento.
- No se han creado proyectos o recursos de producción.
- No se ha iniciado la programación de la aplicación.
- No se ha modificado el despliegue de la web comercial.

## 7. Control de cambios

Cualquier modificación de esta arquitectura deberá seguir el procedimiento de control del proyecto:

**CAMBIO NECESARIO → ANÁLISIS → EXPLICACIÓN DE MOTIVO → ALTERNATIVAS SI PROCEDE → DECISIÓN CONJUNTA → IMPLEMENTACIÓN → REVISIÓN → CIERRE.**

---

**Cierre:** APP 1.2 — Arquitectura técnica aprobada.  
**Siguiente apartado:** APP 1.3 — Relación entre web y aplicación.
