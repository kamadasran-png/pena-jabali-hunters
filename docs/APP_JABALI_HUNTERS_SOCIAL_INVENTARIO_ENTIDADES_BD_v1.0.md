# APP JABALÍ HUNTERS SOCIAL
## Inventario inicial de entidades de la base de datos
**Documento:** APP_JABALI_HUNTERS_SOCIAL_INVENTARIO_ENTIDADES_BD_v1.0  
**Versión:** 1.0  
**Estado:** Aprobado  
**Fase:** FASE 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.1 — Inventario inicial de entidades

## 1. Objeto y alcance
Este documento registra el inventario inicial aprobado de entidades para el diseño lógico de la base de datos de Jabalí Hunters Social. Organiza las entidades en seis bloques funcionales y recoge los criterios que deberán respetarse en el diseño detallado.

El inventario es una base de trabajo. No constituye todavía un esquema SQL definitivo, no fija todos los campos, tipos, claves, cardinalidades, restricciones o índices y no autoriza crear tablas, ejecutar SQL, configurar Supabase ni iniciar programación.

## 2. Principios de diseño aprobados
1. Se utilizará una única base de datos PostgreSQL en Supabase para la aplicación social, conforme a la arquitectura aprobada.
2. Las entidades se relacionarán mediante claves y restricciones que se definirán en los apartados técnicos posteriores.
3. El historial de pagos y periodos de membresía deberá conservarse conforme a las reglas de privacidad y conservación aplicables.
4. El número oficial de socio será permanente, personal, único y no reutilizable.
5. Los pagos de membresía social permanecerán separados de los pagos comerciales de la web.
6. La privacidad se aplicará mediante autorización y políticas RLS, cuyo diseño detallado queda pendiente.
7. Las operaciones administrativas sensibles deberán quedar registradas y ser trazables.
8. Ningún contenido privado será accesible por el mero conocimiento de una URL.
9. Supabase Auth conservará la responsabilidad de autenticación; no se duplicará la gestión de contraseñas en tablas propias.

## 3. Bloque A — Identidad y socios
Entidades incluidas:
- `auth.users`: cuenta de autenticación gestionada por Supabase Auth; no es una tabla propia que deba duplicarse.
- `profiles`: datos personales, presentación y preferencias del perfil.
- `members`: identidad institucional e historial del número oficial de socio.
- `membership_requests`: solicitudes de incorporación.
- `memberships`: periodos individuales de vigencia.
- `payments`: registro e historial de operaciones de pago.
- `stripe_events`: registro auxiliar de eventos recibidos de Stripe, con control de unicidad, procesamiento, trazabilidad y recuperación.

La cuenta, el perfil, la identidad de socio y cada periodo de membresía son conceptos diferenciados.

## 4. Bloque B — Comunidad social
Entidades incluidas:
- `posts`: publicaciones.
- `media`: metadatos y referencias a fotografías y vídeos almacenados fuera de la base de datos.
- `albums`: álbumes personales.
- `album_media`: relación entre álbumes y archivos.
- `comments`: comentarios y respuestas.
- `reactions`: reacciones a publicaciones.
- `follows`: relaciones de seguimiento.
- `user_blocks`: bloqueos personales entre usuarios.
- `groups`: grupos oficiales y su configuración.
- `group_members`: participación de usuarios en grupos.

La estructura detallada de las relaciones, la privacidad y los estados se definirá posteriormente.

## 5. Bloque C — Mensajería
Entidades incluidas:
- `conversations`: conversaciones individuales de la primera versión.
- `conversation_participants`: participantes autorizados de cada conversación.
- `messages`: mensajes enviados dentro de una conversación.

Las conversaciones grupales quedan fuera del alcance inicial aprobado. El diseño deberá asegurar que solo los participantes autorizados accedan al contenido, con las excepciones limitadas y trazables que se aprueben para la gestión legítima de denuncias.

## 6. Bloque D — Editorial y comunicaciones
Entidades incluidas:
- `articles`: artículos del blog.
- `videos`: catálogo de JH TV, con referencias a alojamiento audiovisual externo.
- `official_posts`: comunicados oficiales.
- `notifications`: notificaciones destinadas a los usuarios.
- `notification_preferences`: preferencias de recepción.

La entidad de notificaciones será única; no se crearán sistemas paralelos para notificaciones sociales y editoriales.

## 7. Bloque E — Administración y seguridad
Entidades incluidas:
- `user_roles`: asignación de roles administrativos.
- `reports`: denuncias.
- `moderation_actions`: actuaciones de moderación.
- `audit_logs`: registro de operaciones sensibles y actuaciones relevantes.

Los roles administrativos son independientes de la condición de socio. Las reglas de asignación, separación de funciones, acceso y trazabilidad se detallarán posteriormente.

## 8. Bloque F — Relaciones técnicas adicionales
Se identifican como relaciones auxiliares que deben estudiarse en el diseño detallado:
- `post_media`: asociación entre publicaciones y archivos multimedia.
- `follow_requests`: solicitudes para seguir perfiles privados, si el diseño confirma que conviene mantenerlas como entidad separada de `follows`.
- `stripe_events`: entidad auxiliar para registrar los eventos de Stripe recibidos y evitar reprocesamientos; se incorpora al inventario por decisión de la auditoría APP 2.1.3.5.
- Otras tablas auxiliares que resulten necesarias para integridad referencial, trazabilidad o relaciones de muchos a muchos.

La inclusión de estas relaciones en el inventario no anticipa todavía la decisión final sobre su implementación como tablas independientes.

## 9. Cuestiones transversales que deberán resolverse
### 9.1 Archivos multimedia compartidos
Un mismo archivo podrá relacionarse con diferentes publicaciones o álbumes si el diseño detallado lo permite. La autorización deberá respetar los niveles de privacidad de todas las asociaciones pertinentes y no podrá ampliar el acceso por el mero hecho de existir una asociación más abierta.

### 9.2 Seguimiento y bloqueos
Las solicitudes de seguimiento, las relaciones aceptadas y los bloqueos personales son conceptos distintos. El diseño deberá separar sus estados, efectos y permisos.

### 9.3 Identidad y periodos de membresía
`members` representa la identidad histórica de socio. `memberships` representa cada periodo de vigencia. No deberán fusionarse en una única entidad.

### 9.4 Roles administrativos
Los permisos administrativos serán independientes de la condición de socio. La membresía activa no concederá privilegios administrativos.

## 10. Organización del diseño detallado posterior
Se aprueba estudiar los bloques en el siguiente orden:
1. Identidad, perfiles y socios.
2. Membresías y pagos.
3. Comunidad social.
4. Mensajería.
5. Editorial y notificaciones.
6. Administración y auditoría.
7. Relaciones, claves y restricciones.
8. Revisión integral del modelo.

Este orden organiza el análisis; no impide estudiar en paralelo cuestiones que no tengan dependencias directas.

## 11. Límites de la aprobación
La aprobación de este inventario:
- valida la organización inicial de entidades y los seis bloques funcionales;
- no convierte la lista en un esquema SQL definitivo;
- no aprueba todavía todos los campos, tipos, claves, cardinalidades, índices o restricciones;
- no autoriza crear tablas, ejecutar SQL ni configurar Supabase;
- no autoriza iniciar programación, contratar servicios ni asumir gastos;
- no modifica la web comercial ni sus procesos.

## 12. Siguiente paso
El siguiente apartado será **APP 2.1.2 — Diseño detallado de identidad, perfiles y socios**. Se estudiarán sus tablas, campos, tipos, claves, restricciones e índices propuestos, respetando las decisiones conceptuales aprobadas en APP 1.5. La propuesta se presentará para revisión y aprobación antes de documentar cualquier decisión.
