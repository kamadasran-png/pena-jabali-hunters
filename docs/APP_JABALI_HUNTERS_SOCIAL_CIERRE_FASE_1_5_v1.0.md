# JABALÍ HUNTERS SOCIAL — CIERRE DEL MODELO CONCEPTUAL DE DATOS, IDENTIDAD, MEMBRESÍAS Y PERMISOS

**Fase:** APP 1.5 — Modelo conceptual de datos, autenticación y permisos  
**Versión:** 1.0  
**Fecha:** 03/12/2026  
**Estado:** CERRADA Y APROBADA CONCEPTUALMENTE

## 1. Objeto

Este documento registra el cierre de la fase APP 1.5, tras la definición, aprobación y reconciliación del modelo conceptual de Jabalí Hunters Social.

El cierre consolida las decisiones aprobadas en APP 1.5.1 a APP 1.5.8 y sus documentos complementarios. No equivale a un esquema SQL definitivo, a una configuración técnica de Supabase ni a una autorización para iniciar programación.

## 2. Documentación que integra el cierre

Forman parte de la base documental aprobada:

1. `APP_JABALI_HUNTERS_SOCIAL_DECISION_MEMBRESIA_CADUCADA_v1.0.md`
2. `APP_JABALI_HUNTERS_SOCIAL_DECISION_NUMERO_SOCIO_REINGRESO_v1.0.md`
3. `APP_JABALI_HUNTERS_SOCIAL_DECISION_ENTIDADES_RELACIONES_v1.0.md`
4. `APP_JABALI_HUNTERS_SOCIAL_DECISION_CAMPOS_IDENTIDAD_PERFIL_v1.0.md`
5. `APP_JABALI_HUNTERS_SOCIAL_DECISION_SOLICITUDES_MEMBRESIAS_PAGOS_v1.0.md`
6. `APP_JABALI_HUNTERS_SOCIAL_DECISION_COMUNIDAD_SOCIAL_v1.0.md`
7. `APP_JABALI_HUNTERS_SOCIAL_DECISION_ROLES_MODERACION_v1.0.md`
8. `APP_JABALI_HUNTERS_SOCIAL_DECISION_CONTENIDOS_NOTIFICACIONES_v1.0.md`
9. `APP_JABALI_HUNTERS_SOCIAL_RECONCILIACION_MODELO_CONCEPTUAL_v1.0.md`
10. `APP_JABALI_HUNTERS_SOCIAL_DECISION_PREVALENCIA_USUARIOS_GRATUITOS_v1.0.md`

Se mantienen como referencias superiores y complementarias el documento de Arquitectura Funcional v1.0, la Arquitectura Técnica v1.0 y la decisión de relación entre web y aplicación, interpretadas conjuntamente con las decisiones posteriores aprobadas.

## 3. Modelo conceptual consolidado

### 3.1 Identidad, cuenta y perfil

Se distinguen la cuenta de autenticación, el perfil personal y la identidad institucional de socio.

- Una cuenta puede existir sin membresía.
- Cada cuenta tendrá un perfil personal.
- Cada persona tendrá una única identidad institucional de socio, una vez incorporada y validada.
- La identidad de socio dispone de un número oficial permanente, único y no reutilizable.
- El usuario podrá modificar sus datos personales permitidos, pero no su número oficial ni su estado institucional.
- La fotografía de perfil deberá ser una fotografía real.
- El perfil podrá configurarse como público o privado.
- Los datos privados y administrativos estarán protegidos y no aparecerán en el perfil público.

### 3.2 Número oficial de socio

El número oficial se asignará desde la aplicación al activar la primera membresía, tras validación administrativa y confirmación fiable del pago.

- El número pertenece al historial personal del socio.
- No cambia por renovación ni reingreso.
- No se libera ni reasigna.
- El reingreso exige verificar que se trata de la misma persona.
- Los números de tarjetas comerciales de caza no son números de socio, no acreditan esa condición y no se importan al registro institucional.

### 3.3 Solicitudes, membresías y pagos

- La cuota social es de 19,90 euros por doce meses.
- La renovación es manual y no existen cargos automáticos.
- La solicitud debe ser validada administrativamente.
- La activación depende de la confirmación fiable del pago procesada por el backend.
- Los periodos de membresía se registran individualmente y conservan historial.
- Se permite renovar durante los últimos 30 días; el nuevo periodo comienza al día siguiente del final del periodo vigente.
- En reingreso tras caducidad se registra un nuevo periodo, sin recuperar días anteriores.
- El procesamiento de pagos deberá ser idempotente y disponer de recuperación ante fallos.
- Los pagos sociales permanecen separados de los pagos comerciales de la web.

### 3.4 Caducidad

Cuando una membresía caduca:

- La cuenta gratuita se conserva.
- Se pierden las funciones exclusivas de socio activo.
- El número histórico permanece reservado.
- Las publicaciones y archivos no se eliminan automáticamente por la caducidad.
- Se respetarán las obligaciones y solicitudes aplicables en materia de privacidad, conservación y supresión.

### 3.5 Comunidad social

El modelo contempla publicaciones, archivos multimedia, álbumes, comentarios, reacciones, seguimiento, grupos, participación en grupos, conversaciones, mensajes y notificaciones.

Reglas consolidadas:

- Todos los usuarios registrados podrán publicar contenido básico, comentar, reaccionar y participar en las funciones sociales generales.
- La mensajería privada individual estará disponible para todos los usuarios registrados, gratuitos o socios.
- Las conversaciones grupales quedan fuera del alcance inicial.
- Los perfiles podrán ser públicos o privados.
- Los perfiles privados requerirán aceptación para nuevos seguidores.
- Se contempla una función independiente de bloqueo personal entre usuarios.
- Los álbumes podrán contener múltiples archivos multimedia sin exigir duplicar el archivo.
- La creación de grupos en la primera versión queda reservada a la administración.
- Las funciones especiales podrán reservarse a socios activos si se definen y aprueban expresamente.
- La caducidad de membresía no elimina automáticamente el contenido del usuario.

### 3.6 Contenidos editoriales y comunicaciones

Se contemplan artículos, vídeos de JH TV, comunicaciones oficiales y una única entidad conceptual de notificaciones.

- Blog y comunicados oficiales serán gestionados por editores y administrador principal, según sus permisos.
- JH TV utilizará inicialmente alojamiento audiovisual externo, sin proveedor elegido ni contratado.
- Los contenidos de socios no se trasladarán automáticamente a la web.
- La difusión externa requerirá selección, revisión y autorización.
- Las preferencias de notificación podrán configurarse por el usuario, respetando las comunicaciones necesarias conforme a la naturaleza y base que se definan.

### 3.7 Administración y moderación

Se consolidan cuatro roles:

- Administrador principal.
- Moderador.
- Editor.
- Gestor de socios.

El administrador principal será el único autorizado para asignar o retirar roles administrativos y habrá un único administrador principal activo.

El moderador gestionará denuncias y podrá imponer suspensiones temporales dentro de límites y plazos que deberán aprobarse antes de implementarlos. Las suspensiones definitivas requerirán propuesta del moderador y autorización del administrador principal.

El gestor de socios podrá tramitar y resolver solicitudes dentro de sus atribuciones. El sistema registrará quién tomó cada decisión.

Las acciones sensibles y accesos excepcionales deberán quedar trazados. La autenticación multifactor será obligatoria para todos los roles administrativos.

## 4. Resolución de discrepancias documentales

Se resuelve expresamente la diferencia entre el documento funcional original y las decisiones posteriores en materia de participación de usuarios gratuitos.

Prevalecen las decisiones posteriores y más detalladas de APP 1.5.5 y APP 1.5.8, junto con la decisión de prevalencia aprobada, exclusivamente respecto a las funciones de usuarios gratuitos:

- Publicación básica.
- Mensajería privada individual.
- Comentarios y reacciones.
- Participación en las funciones sociales generales.

El resto del documento funcional original mantiene su vigencia, interpretado conjuntamente con las decisiones posteriores aprobadas.

## 5. Aspectos reservados para fases posteriores

El cierre conceptual no significa que estén decididos o implementados los detalles siguientes:

- Esquema SQL definitivo, tipos de datos, claves, cardinalidades, índices y restricciones.
- Catálogos completos de estados y transiciones.
- Políticas RLS y matriz técnica granular de permisos.
- Procedimientos de privacidad, conservación, exportación, rectificación y supresión.
- Reglas completas de seguimiento, bloqueo y desbloqueo.
- Relación, orden y portada de archivos en álbumes.
- Límites de suspensiones temporales, infracciones y apelaciones.
- Sustitución y recuperación del administrador principal.
- Acceso excepcional a mensajes denunciados y trazabilidad.
- Integridad y retención de registros de auditoría.
- Método técnico de autenticación multifactor.
- Proveedores y configuración de almacenamiento multimedia, vídeo y correo.
- Preferencias y entrega de notificaciones.
- Cancelaciones, disputas, reembolsos y recuperación técnica de pagos.
- Configuración efectiva de Stripe y sus webhooks.
- Diseño y funcionamiento detallado del carnet digital.

Estos elementos deberán resolverse en los apartados técnicos y funcionales correspondientes, con revisión y aprobación expresa cuando proceda.

## 6. Estado de ejecución y límites

A la fecha de este cierre:

- La fase APP 1.5 está cerrada a nivel conceptual y documental.
- No se ha creado el esquema SQL.
- No se han creado tablas ni políticas en Supabase.
- No se ha configurado un proyecto Supabase por efecto de esta fase.
- No se ha modificado la configuración de Stripe.
- No se han contratado servicios ni generado gastos.
- No se ha iniciado la programación de la aplicación.
- La web comercial existente permanece independiente y sin modificaciones por este cierre.

La aprobación de APP 1.5 no autoriza por sí misma ninguna de esas actuaciones.

## 7. Criterio de control

Toda modificación posterior deberá seguir el procedimiento aprobado:

**CAMBIO NECESARIO → ANÁLISIS → EXPLICACIÓN DE MOTIVO → ALTERNATIVAS SI PROCEDE → DECISIÓN CONJUNTA → IMPLEMENTACIÓN → REVISIÓN → CIERRE.**

No se modificarán decisiones aprobadas unilateralmente y no se avanzará a implementación de elementos pendientes sin la aprobación correspondiente.

## 8. Cierre

**APP 1.5 — MODELO CONCEPTUAL DE DATOS, AUTENTICACIÓN Y PERMISOS: CERRADA Y APROBADA CONCEPTUALMENTE.**

La fase deja establecida la base funcional y conceptual para el posterior diseño técnico detallado de datos, autenticación y permisos.

**Siguiente fase de la hoja de ruta:** APP 1.6 — Almacenamiento multimedia, conforme a la planificación general de FASE APP 1. No implica iniciar contratación ni configuración de servicios.
