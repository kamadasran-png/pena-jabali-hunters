# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE EL MODELO DE DATOS DE LA COMUNIDAD SOCIAL

**Apartado:** APP 1.5.5 — Entidades, campos y reglas de la comunidad social  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Objeto

Este documento registra la aprobación conceptual de las entidades, campos y reglas principales de la comunidad social de Jabalí Hunters Social.

La aprobación no constituye un esquema SQL definitivo ni autoriza crear tablas, configurar Supabase, contratar servicios o iniciar programación.

## 2. Publicaciones — posts

Cada publicación tendrá, como mínimo, los siguientes campos conceptuales:

- **id:** identificador único.
- **user_id:** cuenta autora.
- **texto:** contenido escrito.
- **tipo:** texto, fotografía, vídeo o publicación mixta.
- **privacidad:** nivel de visibilidad, por ejemplo pública, seguidores o grupo.
- **group_id:** grupo al que pertenece, cuando corresponda.
- **estado:** situación de la publicación, contemplando borrador, publicada, ocultada o eliminada.
- **fecha_creacion:** fecha de creación.
- **fecha_actualizacion:** última modificación.

### Reglas aprobadas

- Todos los usuarios registrados podrán publicar, con independencia de que sean socios activos o usuarios gratuitos.
- Algunas funciones podrán reservarse a socios activos mediante permisos específicos, pero no se restringirá por defecto la publicación básica a los usuarios gratuitos.
- El autor podrá editar o eliminar sus publicaciones conforme a las reglas de la plataforma.
- La caducidad de la membresía no provocará la eliminación automática de sus publicaciones.
- La moderación podrá intervenir conforme a sus permisos y dejará trazabilidad de las actuaciones.
- La visibilidad respetará la configuración de privacidad y pertenencia a grupos.

## 3. Fotografías y vídeos — media

Se aprueba una entidad conceptual para gestionar archivos multimedia, con los siguientes campos:

- **id:** identificador del archivo.
- **user_id:** usuario que lo incorpora.
- **post_id:** publicación asociada, cuando exista.
- **tipo:** fotografía o vídeo.
- **archivo:** referencia al almacenamiento, no el contenido binario dentro de la base de datos.
- **nombre:** nombre original o título.
- **descripcion:** descripción del contenido.
- **tamaño:** tamaño del archivo.
- **formato:** formato multimedia.
- **estado:** situación del archivo, contemplando pendiente, disponible, oculto o eliminado.
- **fecha_subida:** fecha de incorporación.

Los archivos se alojarán en un servicio de almacenamiento que se decidirá en un apartado técnico posterior. Esta decisión no selecciona proveedor ni capacidad de almacenamiento.

## 4. Álbumes — albums

Los álbumes permitirán organizar fotografías y vídeos. Se aprueban los campos conceptuales:

- **id:** identificador.
- **user_id:** propietario.
- **titulo:** nombre del álbum.
- **descripcion:** presentación.
- **portada:** referencia al archivo que actúe como portada.
- **privacidad:** nivel de visibilidad.
- **estado:** situación del álbum, por ejemplo activo u oculto.
- **fecha_creacion:** fecha de creación.

Un álbum podrá contener múltiples archivos multimedia. Las reglas detalladas de asociación y orden se definirán en el diseño técnico.

## 5. Comentarios — comments

Se aprueban los siguientes campos:

- **id:** identificador.
- **post_id:** publicación comentada.
- **user_id:** autor del comentario.
- **contenido:** texto del comentario.
- **parent_id:** comentario al que responde, cuando corresponda.
- **estado:** situación, contemplando publicado, oculto o eliminado.
- **fecha_creacion:** fecha de publicación.

Se permitirán respuestas a comentarios, formando conversaciones vinculadas a la publicación original.

## 6. Reacciones — reactions

Se aprueba un sistema inicial de reacciones con estas opciones:

- Me gusta.
- Me encanta.
- Interesante.
- Admiración.

Campos conceptuales:

- **id:** identificador.
- **post_id:** publicación.
- **user_id:** usuario que reacciona.
- **tipo:** reacción elegida.
- **fecha:** momento de la reacción.

Cada usuario podrá mantener una sola reacción por publicación y podrá modificarla posteriormente. No se crearán reacciones duplicadas del mismo usuario sobre la misma publicación.

## 7. Seguidores — follows

Se aprueba el seguimiento entre usuarios con los siguientes campos:

- **id:** identificador.
- **follower_id:** usuario que sigue.
- **following_id:** usuario seguido.
- **fecha:** fecha de seguimiento.
- **estado:** situación de la relación, incluyendo activa o bloqueada según el diseño posterior.

Reglas:

- No se podrá seguir a uno mismo.
- No se duplicarán relaciones de seguimiento.
- Los usuarios podrán dejar de seguir a otros.
- Los perfiles podrán configurarse como públicos o privados, a elección del usuario.
- Las solicitudes y autorizaciones necesarias para seguir perfiles privados se definirán en el diseño detallado.

## 8. Grupos — groups

Se aprueba la entidad de grupos con los siguientes campos:

- **id:** identificador.
- **nombre:** nombre del grupo.
- **descripcion:** finalidad y presentación.
- **imagen:** imagen representativa.
- **creador_id:** usuario creador o responsable administrativo.
- **tipo:** categoría de grupo, contemplando oficial, público o privado.
- **estado:** situación, por ejemplo activo, cerrado o archivado.
- **fecha_creacion:** fecha de creación.

### 8.1 Creación y control de grupos

La creación de grupos estará reservada a la administración en la primera versión de la aplicación.

Los grupos oficiales estarán bajo control de la Peña. La clasificación de un grupo como público o privado determinará su visibilidad y acceso, de acuerdo con las reglas que se definan posteriormente.

## 9. Participación en grupos — group_members

Se aprueban los siguientes campos conceptuales:

- **id:** identificador.
- **group_id:** grupo.
- **user_id:** usuario participante.
- **rol:** función dentro del grupo, contemplando administrador, moderador o miembro.
- **estado:** situación de la participación, contemplando pendiente, aceptado o expulsado.
- **fecha_ingreso:** fecha de incorporación.

La administración gestionará la creación y supervisión de grupos. Los permisos concretos de los roles internos de cada grupo se detallarán posteriormente.

## 10. Mensajes privados — conversations y messages

Se aprueba incluir mensajería privada en la primera versión, disponible para todos los usuarios registrados, tanto gratuitos como socios activos.

Se contempla una entidad **conversations** para representar conversaciones individuales y, si se habilitan posteriormente, grupales. Su estructura detallada y sus participantes se definirán en el diseño técnico.

La entidad **messages** tendrá, como mínimo, estos campos:

- **id:** identificador.
- **conversation_id:** conversación a la que pertenece.
- **sender_id:** cuenta remitente.
- **contenido:** texto del mensaje.
- **tipo:** tipo de contenido, contemplando texto o contenido multimedia.
- **fecha_envio:** fecha de envío.
- **estado:** situación del mensaje, contemplando enviado, leído o eliminado.

### Reglas de privacidad y seguridad

- El contenido de una conversación solo será accesible para sus participantes.
- Los usuarios podrán denunciar mensajes o conversaciones conforme al procedimiento de moderación.
- El personal autorizado solo podrá acceder al contenido denunciado cuando sea necesario para tramitar una denuncia o atender un incidente legítimo, con acceso limitado y trazabilidad.
- Los detalles de bloqueo, conservación, eliminación y tratamiento de denuncias se concretarán en los apartados de seguridad y moderación.
- La disponibilidad para todos los usuarios registrados no elimina la obligación de aplicar controles contra abuso, acoso y spam.

## 11. Notificaciones — notifications

Se aprueba una entidad de notificaciones para informar al usuario de:

- Nuevos seguidores o solicitudes de seguimiento.
- Reacciones.
- Comentarios y respuestas.
- Invitaciones o cambios relevantes en grupos.
- Mensajes privados.
- Avisos administrativos.
- Avisos de próxima caducidad de membresía.

Cada usuario solo podrá consultar sus propias notificaciones. Los campos, preferencias, canales y reglas de entrega se definirán posteriormente.

## 12. Reglas generales de comunidad aprobadas

1. Todos los usuarios registrados podrán publicar contenido básico.
2. Las funciones exclusivas de socio activo podrán controlarse mediante permisos específicos, sin impedir por defecto la participación social básica de usuarios gratuitos.
3. Los perfiles podrán ser públicos o privados a elección del usuario.
4. La caducidad de una membresía no eliminará automáticamente las publicaciones, fotografías ni vídeos de su titular.
5. Los autores conservarán el control ordinario sobre sus contenidos, sujeto a las normas y medidas de moderación.
6. La moderación podrá ocultar contenidos que incumplan las normas, con registro de las actuaciones relevantes.
7. Las fotografías, vídeos y álbumes respetarán los niveles de privacidad establecidos.
8. La creación de grupos estará reservada a la administración en la primera versión.
9. La mensajería privada estará disponible para todos los usuarios registrados y sus conversaciones estarán restringidas a sus participantes, con acceso excepcional y trazable para tramitar denuncias legítimas.
10. Los datos y archivos multimedia respetarán las obligaciones aplicables de privacidad y conservación.

## 13. Alcance y límites de la aprobación

Quedan aprobadas las entidades, campos conceptuales y reglas funcionales descritas para publicaciones, multimedia, álbumes, comentarios, reacciones, seguidores, grupos, participación en grupos, conversaciones, mensajes y notificaciones.

Quedan pendientes de definición y aprobación:

- Tipos de datos, longitudes, claves primarias y foráneas.
- Cardinalidades, restricciones e índices.
- Catálogos completos de estados y transiciones.
- Reglas detalladas de privacidad y solicitudes de seguimiento.
- Bloqueos, denuncias y procedimientos de moderación.
- Almacenamiento, límites de tamaño y formatos multimedia.
- Estructura detallada de conversaciones y participantes.
- Políticas RLS y permisos técnicos.
- Plazos y procedimientos de conservación, eliminación y exportación de datos.

Esta aprobación no autoriza crear tablas, modificar Supabase, contratar almacenamiento ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** modelo conceptual de la comunidad social aceptado, con publicación y mensajería para usuarios registrados, perfiles configurables y creación de grupos reservada a la administración.
