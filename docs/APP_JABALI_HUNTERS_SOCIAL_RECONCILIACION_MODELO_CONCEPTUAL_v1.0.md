# JABALÍ HUNTERS SOCIAL — RECONCILIACIÓN Y DECISIONES COMPLEMENTARIAS DEL MODELO CONCEPTUAL

**Apartado:** APP 1.5.8 — Revisión integral y reconciliación  
**Versión:** 1.0  
**Fecha:** 03/12/2026  
**Estado:** PROPUESTAS APROBADAS — PENDIENTE DE CIERRE INTEGRAL DE APP 1.5

## 1. Objeto y alcance

Este documento registra la aprobación expresa del usuario de ocho propuestas de reconciliación surgidas durante la auditoría integral de los documentos APP 1.5.1 a APP 1.5.7.

Su finalidad es completar y armonizar el modelo conceptual antes de preparar el documento de cierre de APP 1.5.

Este documento no sustituye ni reescribe los documentos anteriores. Los complementa y resuelve los puntos concretos aquí enumerados.

La aprobación no constituye un esquema SQL definitivo ni autoriza crear tablas, configurar Supabase, contratar servicios, modificar Stripe o iniciar programación.

## 2. Decisiones complementarias aprobadas

### 2.1 Privacidad del perfil

Se incorpora conceptualmente a `profiles` el campo `privacidad_perfil`, con los valores:

- `publico`
- `privado`

El usuario podrá modificar esta preferencia. Su aplicación efectiva deberá respetar los controles de acceso y las políticas de privacidad que se definan en el diseño técnico.

### 2.2 Seguimiento de perfiles privados

El sistema de seguimiento distinguirá entre:

- Solicitud pendiente de aceptación.
- Seguimiento activo.
- Seguimiento rechazado o retirado, según corresponda.
- Relación bloqueada.

La solicitud de seguimiento a un perfil privado requerirá aceptación del titular del perfil. Los bloqueos entre usuarios se tratarán como una función independiente y no como un simple estado de seguimiento.

Los estados definitivos, transiciones y restricciones técnicas se concretarán en el diseño detallado.

### 2.3 Relación entre álbumes y archivos multimedia

Se incorpora una relación conceptual específica entre álbumes y archivos de `media`.

Un álbum podrá contener múltiples fotografías y vídeos. La asociación permitirá organizar archivos sin exigir la duplicación del archivo multimedia. La posibilidad de que un mismo archivo pertenezca a más de un álbum, así como el orden, la portada y las reglas de retirada, quedan para el diseño detallado.

### 2.4 Conversaciones privadas en la primera versión

La primera versión de Jabalí Hunters Social ofrecerá conversaciones privadas individuales.

Se contempla una relación específica que identifique a los participantes de cada conversación y permita comprobar que solo ellos pueden acceder a sus mensajes.

Las conversaciones grupales no forman parte del alcance inicial aprobado y podrán estudiarse como ampliación futura, mediante decisión expresa.

### 2.5 Entidad única de notificaciones

Se confirma que existirá una única entidad conceptual `notifications`.

Esta entidad integrará los tipos, campos, preferencias y reglas aprobados en APP 1.5.5 y APP 1.5.7. No se crearán dos sistemas independientes de notificaciones.

APP 1.5.7 constituye la referencia ampliada para contenidos editoriales, comunicaciones oficiales, categorías de notificación y preferencias de recepción; se mantiene lo aprobado en APP 1.5.5 en cuanto a notificaciones sociales.

### 2.6 Suspensiones temporales

El moderador podrá imponer suspensiones temporales dentro de límites, criterios y plazos que deberán quedar definidos y aprobados antes de la implementación.

Las suspensiones definitivas seguirán requiriendo propuesta del moderador y autorización del administrador principal.

Toda actuación deberá quedar registrada y ser trazable. La aprobación de esta regla no fija todavía duración máxima, catálogo de infracciones ni procedimiento de apelación.

### 2.7 Resolución de solicitudes de socio

El gestor de socios podrá revisar, tramitar y resolver solicitudes de incorporación dentro de sus atribuciones aprobadas.

El administrador principal conservará la supervisión general y las facultades de gestión completa descritas en APP 1.5.6.

El sistema deberá identificar y registrar a la persona que resuelve cada solicitud mediante el campo conceptual `resuelto_por`. La aprobación administrativa de una solicitud no activa por sí sola la membresía: se mantiene el requisito de confirmación fiable del pago y activación conforme a APP 1.5.4.

### 2.8 Bloqueo personal entre usuarios

Se incorpora conceptualmente una función de bloqueo personal entre usuarios, independiente de las sanciones administrativas y del sistema de denuncias.

El bloqueo limitará las interacciones entre las cuentas implicadas conforme a las reglas de producto que se definan. No sustituirá la posibilidad de denunciar conductas ni impedirá que la administración tramite denuncias legítimas.

Los efectos concretos sobre seguimiento, mensajes, comentarios, visibilidad, desbloqueo y conservación de contenido quedan pendientes de especificación detallada.

## 3. Reglas de coherencia que se mantienen

Las decisiones complementarias no alteran los siguientes criterios aprobados:

1. La cuenta de usuario, el perfil, la identidad de socio y cada periodo de membresía son conceptos diferenciados.
2. El número oficial de socio es personal, permanente, único y no reutilizable; el reingreso conserva el número tras verificar la identidad.
3. Los números de tarjetas comerciales de caza no son números de socio y no se importan al registro institucional.
4. La cuota social es de 19,90 euros por doce meses, con renovación manual y sin cargos automáticos.
5. Los pagos de membresía permanecen separados de los pagos comerciales de la web.
6. La caducidad de la membresía no elimina automáticamente la cuenta ni los contenidos del usuario.
7. Los usuarios registrados gratuitos podrán participar en las funciones sociales básicas aprobadas.
8. La creación de grupos en la primera versión queda reservada a la administración.
9. Los mensajes privados solo serán accesibles para sus participantes, salvo acceso excepcional legítimo, limitado y trazable conforme al procedimiento que se defina.
10. Los roles administrativos siguen siendo administrador principal, moderador, editor y gestor de socios.
11. El administrador principal será el único autorizado para asignar o retirar roles administrativos.
12. Las suspensiones definitivas requieren autorización del administrador principal.
13. La autenticación multifactor será obligatoria para todos los roles administrativos.
14. Los contenidos de socios no se publicarán automáticamente en la web comercial; cualquier difusión externa requerirá selección, revisión y autorización.

## 4. Decisiones y especificaciones que siguen pendientes

La aprobación de estas ocho propuestas no cierra los aspectos técnicos o funcionales que los documentos anteriores dejaron expresamente pendientes. Entre ellos:

- Tipos de datos, claves primarias y foráneas, cardinalidades, índices y restricciones.
- Catálogos completos de estados y transiciones.
- Políticas RLS y matriz técnica de permisos.
- Procedimientos de privacidad, conservación, exportación, rectificación y supresión.
- Reglas completas de solicitudes de seguimiento, bloqueo y desbloqueo.
- Relación y ordenación de archivos dentro de álbumes.
- Límites y criterios de suspensiones temporales y procedimiento de apelación.
- Procedimiento de sustitución y recuperación del administrador principal.
- Acceso excepcional a mensajes denunciados y su trazabilidad.
- Integridad y conservación de registros de auditoría.
- Método de autenticación multifactor.
- Proveedor de almacenamiento multimedia, vídeo y correo.
- Preferencias detalladas y reglas de entrega de notificaciones.
- Tratamiento detallado de cancelaciones, disputas y reembolsos.
- Configuración de Stripe y mecanismos técnicos de recuperación.

Estos puntos no se consideran aprobados por este documento y deberán abordarse en sus fases correspondientes.

## 5. Estado de APP 1.5.8

El usuario ha aprobado expresamente las ocho propuestas de reconciliación descritas en el apartado 2.

Este documento registra esa aprobación complementaria. La revisión integral deberá comprobar su encaje definitivo con todos los documentos de APP 1.5.1 a APP 1.5.7 antes de emitir el cierre de APP 1.5.

**Resultado:** ocho decisiones complementarias aprobadas y registradas.  
**Estado de APP 1.5:** pendiente de revisión final y aprobación del documento de cierre.  
**Límite:** no se autoriza todavía la creación de tablas, la configuración de Supabase ni el inicio de programación.
