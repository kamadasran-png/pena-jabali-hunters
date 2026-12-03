# APP JABALÍ HUNTERS SOCIAL
## Identificación de bloqueos reales para programar
**Documento:** APP_JABALI_HUNTERS_SOCIAL_BLOQUEOS_REALES_PROGRAMACION_v1.0  
**Versión:** 1.0  
**Estado:** Aprobado  
**Fase:** APP 1.7.3.3 — Identificación de bloqueos reales para programar

## 1. Objeto
Este documento distingue los bloqueos que impiden implementar funcionalidades reales, los que permiten avanzar parcialmente y los que pueden resolverse durante el desarrollo o antes del lanzamiento. El objetivo es evitar retrabajos y preservar la seguridad de la aplicación.

## 2. Categorías
- **Bloqueante:** no debe desarrollarse la funcionalidad definitiva hasta resolver la dependencia.
- **Bloqueo parcial:** puede avanzarse en diseño, estructura o componentes independientes, pero no completar la funcionalidad real.
- **No bloqueante:** puede resolverse durante el desarrollo o antes del lanzamiento sin impedir el trabajo inicial previsto.

La clasificación se refiere al módulo afectado, no necesariamente al conjunto de la aplicación.

## 3. Clasificación por módulos

| Módulo | Clasificación | Motivo |
|---|---|---|
| Registro y acceso | Bloqueo parcial | Puede diseñarse la interfaz; faltan concretar la configuración y seguridad de Auth. |
| Perfiles de usuario | Bloqueo parcial | Puede diseñarse la presentación; faltan esquema SQL y políticas RLS. |
| Membresías | Bloqueante | Deben traducirse las reglas aprobadas a estados, transiciones y restricciones técnicas. |
| Pagos Stripe | Bloqueante | Faltan contratos de webhook, conciliación y tratamiento de incidencias. |
| Muro social | Bloqueo parcial | Puede prepararse la interfaz; faltan cerrar datos, permisos y privacidad. |
| Comentarios y reacciones | Bloqueo parcial | Necesitan relaciones de datos y reglas de autorización. |
| Seguidores | Bloqueo parcial | Falta concretar relaciones y permisos de perfiles privados. |
| Mensajería privada | Bloqueante | No debe implementarse sin aislamiento de conversaciones y reglas de acceso. |
| Grupos oficiales | Bloqueo parcial | Puede diseñarse la interfaz; faltan estructura y permisos definitivos. |
| Fotografías y vídeos | Bloqueante | Faltan reglas de autorización multimedia, privacidad compartida y configuración de almacenamiento. |
| Álbumes | Bloqueo parcial | Puede diseñarse la experiencia; depende del modelo multimedia. |
| Blog | Bloqueo parcial | Falta decidir su encaje editorial y sus permisos. |
| Notificaciones | Bloqueo parcial | Puede diseñarse su interfaz; faltan eventos y arquitectura de entrega. |
| JH TV | No bloqueante para la primera implementación social | Puede quedar fuera de la primera implementación social, con proveedor pendiente. |
| Administración | Bloqueante | Faltan recuperación del administrador, permisos técnicos y MFA operativo. |

## 4. Trabajo que puede adelantarse
Se permite preparar, sin conectar servicios reales ni utilizar datos personales:
- Diseño visual y navegación general.
- Componentes reutilizables de interfaz.
- Diseño adaptable a móviles y ordenadores.
- Pantallas preliminares de perfiles, muro y grupos con datos ficticios.
- Estructura de navegación y experiencia de usuario.

Las interfaces y datos ficticios no se considerarán funcionalidades de producción ni podrán habilitar accesos reales. No se introducirán credenciales ni datos personales reales en estas pruebas.

## 5. Trabajo que debe esperar a resolver sus dependencias
No se implementarán como funcionalidades reales:
- Activación de membresías y pagos.
- Acceso a conversaciones privadas.
- Subida y descarga de archivos privados.
- Operaciones administrativas sensibles.

Cada módulo deberá contar con sus decisiones técnicas, controles de autorización y pruebas correspondientes antes de considerarse funcional.

## 6. Seis bloques de resolución técnica

1. **Modelo SQL:** estructura de datos, claves y relaciones.
2. **Identidad y permisos:** Auth, RLS, roles y recuperación administrativa.
3. **Membresías y pagos:** estados, transiciones, Stripe y conciliación.
4. **Multimedia:** privacidad, R2, autorizaciones y archivos compartidos.
5. **Comunidad:** relaciones, mensajería, grupos y encaje del blog.
6. **Infraestructura:** entornos, secretos, correo y configuración de servicios.

Los bloques se resolverán siguiendo el mapa de dependencias aprobado. Las tareas independientes podrán avanzar en paralelo cuando no comprometan decisiones pendientes.

## 7. Criterios aprobados para iniciar el desarrollo
Se aprueban expresamente los siguientes criterios:
- Se puede adelantar la interfaz y la estructura visual con datos ficticios.
- No se implementarán funcionalidades reales que dependan de decisiones técnicas todavía abiertas.
- Ningún módulo sensible se considerará terminado hasta superar sus pruebas de seguridad.
- No se conectarán servicios ni se realizarán despliegues sin autorización expresa.

## 8. Límites de esta aprobación
Esta aprobación no autoriza:
- iniciar ahora la programación o crear la estructura de código;
- configurar Supabase, Cloudflare, R2, Stripe, correo u otros servicios;
- crear proyectos, cuentas, buckets, secretos o credenciales;
- realizar despliegues o cambios DNS;
- contratar servicios ni asumir gastos;
- modificar la web comercial o sus procesos.

Cualquier inicio de implementación requerirá una decisión y autorización específica posterior.

## 9. Siguiente paso
El siguiente apartado será **APP 1.7.3.4 — Orden de resolución por módulos**, para convertir los bloqueos identificados en una secuencia concreta de decisiones y entregables. Se presentará para revisión y aprobación antes de documentar el cierre de APP 1.7.3.
