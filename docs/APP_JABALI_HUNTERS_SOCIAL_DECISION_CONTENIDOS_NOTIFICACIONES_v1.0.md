# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE CONTENIDOS EDITORIALES Y NOTIFICACIONES

**Apartado:** APP 1.5.7 — Contenidos editoriales, JH TV y notificaciones  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Objeto

Este documento registra la aprobación conceptual de las entidades, campos y reglas para el blog, JH TV, las comunicaciones oficiales y las notificaciones de Jabalí Hunters Social.

La aprobación no selecciona proveedores concretos, no contrata servicios ni autoriza crear tablas, configurar Supabase o iniciar programación.

## 2. Blog — articles

Se aprueba una entidad editorial para artículos, noticias, crónicas, reportajes y novedades.

Campos conceptuales:

- **id:** identificador del artículo.
- **titulo:** titular.
- **subtitulo:** entradilla o resumen.
- **contenido:** cuerpo del artículo.
- **imagen_portada:** referencia a la imagen principal.
- **autor_id:** editor responsable.
- **categoria:** clasificación editorial.
- **estado:** situación, contemplando borrador, revisión, publicado o archivado.
- **fecha_publicacion:** fecha de publicación.
- **fecha_actualizacion:** última modificación.
- **destacado:** indica si el artículo se muestra como contenido destacado.

### 2.1 Publicación y permisos

- Podrán publicar artículos los usuarios con rol de **editor** y el **administrador principal**.
- Los socios y usuarios gratuitos no tendrán publicación directa en el blog oficial.
- La publicación de artículos estará sujeta a revisión editorial y a los permisos correspondientes.
- Los contenidos del blog de la aplicación no se trasladarán automáticamente a la web comercial.

## 3. JH TV — videos

Se aprueba una entidad conceptual para el catálogo audiovisual JH TV.

Campos conceptuales:

- **id:** identificador del vídeo.
- **titulo:** título.
- **descripcion:** presentación.
- **url_video:** dirección o referencia al vídeo alojado externamente.
- **imagen_portada:** miniatura o imagen representativa.
- **categoria:** clasificación temática.
- **autor_id:** responsable editorial.
- **estado:** situación, contemplando borrador, publicado o archivado.
- **fecha_publicacion:** fecha de publicación.
- **destacado:** indica si el vídeo se presenta como destacado.

### 3.1 Alojamiento audiovisual

Se aprueba utilizar inicialmente una plataforma externa para alojar los vídeos y mostrarlos en JH TV mediante enlaces o integración compatible.

Esta decisión no selecciona un proveedor concreto, no autoriza crear cuentas ni contratar planes. La elección de plataforma, condiciones de privacidad, disponibilidad, costes y método de integración quedan pendientes de evaluación técnica y aprobación expresa.

Los vídeos no se almacenarán directamente en la base de datos. La posible incorporación futura de almacenamiento propio requerirá una decisión separada.

## 4. Comunicaciones oficiales — official_posts

Se aprueba una entidad para comunicados institucionales de la Peña, incluyendo convocatorias, anuncios de jornadas, comunicados, avisos importantes e información oficial.

Campos conceptuales:

- **id:** identificador.
- **titulo:** título del comunicado.
- **contenido:** texto del comunicado.
- **imagen:** referencia a imagen opcional.
- **autor_id:** responsable de publicación.
- **prioridad:** normal, importante o urgente.
- **estado:** situación, contemplando borrador, publicado o archivado.
- **fecha_publicacion:** fecha de publicación.
- **fecha_fin:** final de vigencia, cuando corresponda.

### 4.1 Publicación y prioridad

- Podrán publicar comunicados oficiales el **administrador principal** y los **editores**.
- Los demás roles administrativos no tendrán permiso de publicación oficial por el mero hecho de ser administradores funcionales.
- Se mantendrán tres niveles: normal, importante y urgente.
- Los comunicados importantes y urgentes tendrán presentación y aviso destacados, sin confundir su prioridad con una notificación obligatoria por correo.
- La clasificación urgente deberá reservarse para comunicaciones que realmente requieran atención prioritaria.

## 5. Notificaciones — notifications

Se aprueba una entidad de notificaciones para informar a cada usuario de acontecimientos relevantes.

Tipos contemplados:

- Nuevo seguidor o solicitud de seguimiento.
- Reacción a una publicación.
- Nuevo comentario o respuesta.
- Mensaje privado.
- Invitación o novedad relevante de un grupo.
- Comunicación oficial.
- Aviso de próxima caducidad de membresía.
- Confirmación de pago.
- Confirmación de alta.
- Resolución de solicitud de socio.
- Avisos de moderación y seguridad.

Campos conceptuales:

- **id:** identificador.
- **user_id:** usuario destinatario.
- **tipo:** clase de notificación.
- **titulo:** título del aviso.
- **mensaje:** texto del aviso.
- **referencia_tipo:** tipo de elemento relacionado.
- **referencia_id:** identificador del elemento relacionado.
- **leida:** indica si se ha leído.
- **fecha_creacion:** fecha de generación.
- **fecha_lectura:** fecha de lectura, cuando exista.

Cada usuario solo podrá consultar sus propias notificaciones.

## 6. Preferencias de notificación

Se aprueba que el usuario pueda configurar sus preferencias de recepción, incluyendo:

- Notificaciones dentro de la aplicación.
- Avisos por correo electrónico.
- Avisos de actividad social.
- Comunicaciones oficiales.
- Avisos de membresía y pagos.

Los avisos por correo ordinarios quedarán a elección del usuario, según sus preferencias.

Esta elección no permitirá desactivar comunicaciones necesarias por motivos de seguridad, privacidad, gestión de pagos, estado de la cuenta u otras obligaciones legítimas. La naturaleza de cada comunicación, su canal necesario y la base aplicable se definirán en el diseño funcional y de privacidad correspondiente.

La configuración detallada de categorías, canales y excepciones se definirá en una fase posterior. La presente aprobación no supone contratar ni configurar un proveedor de correo.

## 7. Relación con la web comercial

Se mantienen las decisiones aprobadas sobre la separación entre aplicación y web:

- Los artículos del blog no se publicarán automáticamente en la web comercial.
- Los vídeos de JH TV no se incorporarán automáticamente a la web.
- Las publicaciones de los socios no se trasladarán automáticamente.
- La dirección podrá seleccionar contenidos para difusión externa.
- Toda publicación externa requerirá revisión y autorización, respetando los derechos y permisos correspondientes.

## 8. Alcance y límites de la aprobación

Quedan aprobados conceptualmente las entidades, campos y reglas descritas para artículos, JH TV, comunicaciones oficiales, notificaciones y preferencias de notificación.

Quedan pendientes de definición y aprobación:

- Tipos de datos, claves, relaciones y restricciones técnicas.
- Categorías editoriales y catálogo definitivo de estados.
- Proveedor externo de vídeo y método de integración.
- Reglas de derechos, privacidad y moderación del material audiovisual.
- Canales y proveedor de correo electrónico.
- Preferencias detalladas y clasificación de comunicaciones necesarias.
- Reglas de programación, entrega, reintentos y caducidad de notificaciones.
- Políticas RLS y permisos técnicos.

Esta aprobación no autoriza crear tablas, modificar Supabase, contratar servicios, configurar proveedores externos ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** modelo conceptual de contenidos editoriales y notificaciones aceptado; blog y comunicados bajo responsabilidad de editores y administrador principal, JH TV con alojamiento externo inicial pendiente de proveedor, avisos por correo a elección del usuario salvo comunicaciones necesarias y prioridades normal, importante y urgente.
