# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE ENTIDADES Y RELACIONES DEL MODELO CONCEPTUAL

**Apartado:** APP 1.5.2 — Entidades y relaciones conceptuales  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Objeto

Este documento registra la aprobación de la estructura conceptual de información de Jabalí Hunters Social. Define los grandes bloques de entidades y sus relaciones funcionales, como base para el posterior diseño detallado de campos y relaciones.

No constituye todavía un esquema SQL ni una autorización para crear tablas, configurar Supabase o iniciar programación.

## 2. Identidad y cuentas

Se distinguen los siguientes elementos:

- **auth.users:** cuenta de acceso y autenticación gestionada por Supabase.
- **profiles:** perfil personal del usuario, con los datos de presentación y preferencias que se definan.
- **members:** identidad institucional de socio, vinculada a la persona y titular de un número oficial permanente.

Una cuenta de usuario podrá existir sin que su titular sea socio. La cuenta, el perfil y la condición de socio son conceptos diferenciados.

Cada persona tendrá una única identidad institucional de socio. El número oficial será permanente, personal, único y no reutilizable, de acuerdo con la decisión aprobada sobre el número de socio en caso de reingreso.

## 3. Solicitudes, membresías y pagos

Se aprueban conceptualmente estas entidades:

- **membership_requests:** solicitudes de incorporación y su proceso de validación administrativa.
- **memberships:** periodos de vigencia de las membresías.
- **payments:** registro de pagos y sus confirmaciones.

Una identidad de socio podrá estar vinculada a distintos periodos de membresía a lo largo del tiempo. Cada pago deberá quedar relacionado con el periodo que corresponda y conservar trazabilidad propia.

La activación de la primera membresía y la asignación del número oficial seguirán el flujo aprobado: validación administrativa, confirmación fiable del pago y activación. La confirmación no dependerá únicamente del retorno del navegador; se utilizará el mecanismo fiable de confirmación de Stripe que se concrete en el diseño técnico.

La cuota aprobada es de 19,90 euros por 12 meses, con renovación manual y sin cargos automáticos.

## 4. Comunidad social

Se aprueban como entidades conceptuales:

- Publicaciones.
- Fotografías y vídeos.
- Álbumes.
- Comentarios.
- Reacciones.
- Seguidores.
- Grupos.
- Participaciones en grupos.
- Mensajes privados.
- Notificaciones.

Los contenidos e interacciones sociales estarán vinculados a las cuentas de usuario que los generen, con las reglas de acceso y conservación que se definan posteriormente.

## 5. Contenidos editoriales

Se aprueban los siguientes bloques:

- Blog.
- JH TV.
- Contenidos destacados.
- Selección de publicaciones para posible difusión externa.

La incorporación de contenido de socios a la web comercial no será automática. Requerirá selección, revisión y autorización administrativa, respetando los permisos correspondientes.

## 6. Administración y moderación

Se aprueban conceptualmente:

- Roles administrativos.
- Denuncias.
- Acciones de moderación.
- Registro de actuaciones relevantes.

Los permisos administrativos serán independientes de la condición de socio. Ser socio no concederá automáticamente funciones de administración, edición o moderación.

Los roles previstos en la arquitectura funcional —administrador principal, moderador, editor y gestor de socios— servirán de referencia para el diseño detallado de permisos.

## 7. Separación de la actividad comercial

La numeración y los datos de las tarjetas comerciales de caza de la web permanecerán separados del registro institucional de socios de la aplicación.

- Una tarjeta comercial no acredita por sí misma la condición de socio.
- Ser socio no concede automáticamente una tarjeta comercial.
- No se importarán números de tarjetas comerciales al registro de socios.
- Los circuitos de pago comerciales y los pagos de membresía seguirán separados.

## 8. Principios de autorización

Los permisos de acceso se determinarán combinando los roles aplicables y el estado de la cuenta y de la membresía, según corresponda a cada función.

La cuenta podrá seguir existiendo cuando una membresía caduque. La caducidad retirará las funciones exclusivas de socio activo, conforme a la decisión aprobada sobre membresías caducadas.

## 9. Alcance y límites de la aprobación

Queda aprobada la estructura conceptual de entidades y relaciones descrita en este documento.

Quedan pendientes de definición y aprobación:

- Los campos concretos de cada entidad.
- Las claves primarias y foráneas.
- Las cardinalidades y restricciones detalladas.
- Los estados y transiciones completos.
- Las reglas técnicas de seguridad y políticas RLS.
- El esquema SQL definitivo.

Esta aprobación no autoriza crear tablas, modificar Supabase, configurar servicios ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** estructura conceptual de entidades y relaciones aceptada como base para el siguiente apartado de APP 1.5.
