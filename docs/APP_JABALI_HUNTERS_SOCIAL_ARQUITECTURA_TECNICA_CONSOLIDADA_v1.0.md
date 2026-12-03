# JABALÍ HUNTERS SOCIAL — ARQUITECTURA TÉCNICA CONSOLIDADA

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Versión:** 1.0  
**Estado:** APROBADA PARA REFERENCIA DE DISEÑO  
**Alcance:** Consolidación de las decisiones aprobadas en APP 1.7.2. No autoriza implementación, contratación ni configuración de servicios.

## 1. Objeto y alcance

Este documento reúne en una arquitectura de referencia las decisiones aprobadas en los siete apartados de APP 1.7.2. Debe leerse junto con los documentos funcionales y técnicos anteriores, que conservan su validez y detalle.

La arquitectura define responsabilidades, comunicaciones, módulos de datos, seguridad, despliegue y monitorización. No constituye un diseño de implementación completo: el esquema SQL, políticas RLS detalladas, configuración de proveedores, endpoints y procedimientos operativos siguen pendientes.

## 2. Arquitectura general

La solución se organiza en los siguientes componentes:

1. **Frontend:** React, TypeScript y Vite.
2. **Alojamiento frontend:** Cloudflare Pages, modalidad gratuita prevista.
3. **Identidad y backend:** Supabase Auth y Supabase Edge Functions.
4. **Base de datos:** PostgreSQL en Supabase.
5. **Autorización de datos:** Row Level Security (RLS).
6. **Pagos de membresía:** Stripe, con webhooks firmados, verificados e idempotentes.
7. **Almacenamiento multimedia:** Cloudflare R2, con objetos privados.
8. **Servicios complementarios:** proveedor de correo transaccional, plataforma externa JH TV y sistema independiente de copias de seguridad.

El subdominio aprobado para la aplicación es `app.cazadordejabalies.com`. IONOS continuará como proveedor DNS. La web comercial seguirá independiente en GitHub Pages.

## 3. Responsabilidades y fronteras de seguridad

### 3.1 Frontend

El frontend presenta la interfaz y permite al usuario solicitar operaciones: registro, acceso, consulta de contenidos, publicaciones, interacciones, solicitudes de membresía, mensajería y operaciones multimedia autorizadas.

El frontend no será autoridad para determinar roles, condición de socio ni permisos sobre información privada. No contendrá credenciales privilegiadas de Supabase, Stripe o R2.

### 3.2 Supabase

Supabase será la autoridad central sobre identidad, datos y permisos. Gestionará sesiones mediante Auth, almacenará datos en PostgreSQL y aplicará RLS en el servidor.

Las consultas directas desde React solo se permitirán cuando estén protegidas por políticas RLS adecuadas. Ocultar elementos en la interfaz no constituye control de acceso.

### 3.3 Edge Functions

Las operaciones sensibles o que requieran coordinación entre servicios pasarán por Edge Functions, incluyendo:
- Solicitudes y activaciones de membresía.
- Procesamiento de renovaciones.
- Asignación y recuperación de números de socio.
- Operaciones administrativas.
- Autorizaciones temporales de subida y descarga de R2.
- Validación y procesamiento multimedia.
- Accesos excepcionales sujetos a auditoría.
- Envío de comunicaciones sensibles.

Se aplicará el principio de mínimo privilegio y las comprobaciones se realizarán en el servidor.

### 3.4 Servicios externos

- **Stripe:** procesa los pagos de membresía social.
- **R2:** almacena archivos multimedia privados.
- **Correo transaccional:** enviará confirmaciones y notificaciones mediante backend.
- **JH TV:** alojará vídeo editorial en una plataforma externa aún no seleccionada.
- **Copias de seguridad:** conservarán copias independientes y coordinadas de datos y archivos.

## 4. Comunicaciones y flujos críticos

### 4.1 Registro y acceso

Supabase Auth gestiona identidad y sesión. PostgreSQL conserva perfiles y situación de membresía. RLS limita el acceso a los datos según identidad, permisos y contexto.

### 4.2 Membresía y pagos

1. El usuario solicita el alta y administración valida la solicitud.
2. El backend solicita a Stripe la creación de la sesión de pago.
3. Stripe procesa el pago.
4. Stripe envía un webhook firmado a una Edge Function.
5. El backend verifica la firma, identifica el evento y aplica idempotencia.
6. Se registra el pago y se activa la membresía cuando corresponda.
7. Se asigna o recupera el número de socio conforme a las decisiones aprobadas y se habilita el carnet digital.

La página de retorno de Stripe no confirma por sí misma el pago. Los pagos de la aplicación permanecerán separados de los pagos comerciales de la web. Los eventos duplicados y reintentos no podrán provocar cobros o activaciones duplicados.

### 4.3 Multimedia

1. El usuario solicita subir un archivo.
2. Supabase comprueba identidad, permisos y límites.
3. Una Edge Function autoriza temporalmente la subida a R2.
4. El archivo entra en cuarentena.
5. Se valida, analiza y procesa.
6. Se registra su referencia y metadatos.
7. Solo después de superar los controles queda disponible conforme a los permisos aprobados.

Para descargar o visualizar, el backend comprobará los permisos antes de emitir una autorización temporal. Los binarios permanecerán en R2; PostgreSQL conservará metadatos y referencias.

### 4.4 Errores y trazabilidad

Los procesos críticos tendrán identificadores de operación. Los reintentos serán seguros e idempotentes cuando corresponda. Los errores temporales no producirán pérdidas silenciosas; los procesos no completados quedarán identificados para revisión.

Los registros evitarán almacenar contraseñas, secretos, tokens o contenido privado innecesario.

## 5. Módulos funcionales de datos

La información se organizará en ocho módulos lógicos dentro de una única base de datos PostgreSQL en Supabase. No se crearán ocho bases de datos independientes.

1. **Identidad y perfiles:** cuentas, perfiles, privacidad y preferencias.
2. **Socios:** solicitudes, identidad de socio, número permanente e historial de periodos de membresía.
3. **Pagos:** operaciones de pago, identificadores Stripe, resultados, reembolsos y disputas.
4. **Comunidad:** publicaciones, comentarios y reacciones.
5. **Relaciones:** seguimientos, solicitudes de seguimiento y pertenencia a grupos.
6. **Comunicación:** conversaciones individuales, participantes, mensajes y notificaciones.
7. **Multimedia:** metadatos, álbumes, privacidad y referencias a objetos R2.
8. **Administración y auditoría:** roles, moderación, registros y actuaciones administrativas.

### 5.1 Reglas de separación

- Una cuenta puede existir sin membresía.
- La caducidad de una membresía no elimina la cuenta ni su contenido.
- Los pagos mantienen registros propios y separados de los periodos de membresía.
- Una publicación referencia archivos multimedia; no contiene los binarios.
- La mensajería es independiente del muro social y dispone de controles de acceso propios.
- Las actuaciones administrativas relevantes quedan sujetas a trazabilidad.

## 6. Seguridad y privacidad

### 6.1 Cuentas y sesiones
- Supabase Auth gestiona autenticación.
- Las contraseñas no se almacenarán en la base de datos de la aplicación como texto legible.
- Se establecerán mecanismos de recuperación de cuenta y revocación de sesiones.
- MFA será obligatorio para los roles administrativos.
- Las operaciones sensibles podrán requerir comprobaciones adicionales.

### 6.2 Permisos y privacidad
Se mantienen los estados de visitante, usuario registrado gratuito y socio validado. La condición de socio no concede acceso automático a perfiles, mensajes o álbumes privados.

Se mantienen los niveles de privacidad aprobados: público, usuarios registrados, seguidores autorizados, grupo y privado. Los controles se aplicarán en servidor mediante RLS y mecanismos de autorización.

### 6.3 Mensajería
Solo los participantes autorizados podrán consultar una conversación. Los moderadores no tendrán acceso ordinario e indiscriminado a mensajes privados. Los accesos excepcionales requerirán causa legítima, alcance limitado y auditoría. La primera versión tendrá conversaciones individuales, no grupales.

### 6.4 Multimedia
Los archivos serán privados en R2, con autorización temporal, cuarentena y validación. Se eliminarán metadatos EXIF sensibles, incluido GPS; se comprobarán formato, tamaño e integridad y se analizarán archivos potencialmente maliciosos. Los archivos eliminados tendrán recuperación durante 30 días y se comprobarán las referencias antes del borrado físico.

### 6.5 Administración
Se mantienen los roles aprobados: administrador principal, moderador, editor y gestor de socios. Cada rol tendrá los permisos mínimos necesarios. Las actuaciones administrativas importantes y accesos excepcionales quedarán registrados.

### 6.6 Conservación
La caducidad de la membresía no elimina la cuenta ni las publicaciones y fotografías. La eliminación de cuentas tendrá un procedimiento específico de supresión o anonimización. Las copias estarán sujetas a su propia política de conservación.

## 7. Despliegue y entornos

Se aprueba una estructura con tres niveles:

- **Desarrollo:** rama de trabajo prevista `desarrollo`, para código en construcción y pruebas iniciales.
- **Previsualización:** despliegues de revisión para pruebas funcionales, visuales y de seguridad.
- **Producción:** rama `main`, con versión estable y datos reales.

Cada entorno tendrá credenciales y configuración diferenciadas. Desarrollo y previsualización utilizarán usuarios de prueba y servicios en modo de prueba; producción utilizará los servicios reales. No se emplearán datos personales reales de socios en pruebas salvo necesidad justificada y procedimiento de protección adecuado.

### 7.1 Flujo de publicación

1. Desarrollo del cambio en `desarrollo`.
2. Generación de previsualización.
3. Pruebas funcionales y de seguridad.
4. Revisión y aprobación expresa.
5. Integración en `main` mediante el procedimiento autorizado.
6. Despliegue y comprobación posterior.

La rama principal deberá protegerse frente a modificaciones accidentales. Ningún cambio pasará automáticamente a producción.

### 7.2 Separación de la web comercial

La web comercial seguirá en GitHub Pages. Su workflow `pages.yml` no se modificará para desplegar la aplicación. El código social residirá en `app/` y Cloudflare Pages publicará exclusivamente la aplicación. No se modificarán registros DNS de la web ni del correo. El subdominio de la aplicación permanecerá independiente.

La reversión del frontend no revierte automáticamente cambios en la base de datos; las migraciones y modificaciones de datos requerirán su propio procedimiento de recuperación.

## 8. Monitorización, registros y mantenimiento

Se supervisarán siete áreas:

1. **Disponibilidad:** respuesta de la aplicación, acceso, registro, Supabase y HTTPS.
2. **Errores:** navegación, autenticación, consultas, Edge Functions y operaciones incompletas.
3. **Pagos:** pagos iniciados y confirmados, webhooks, duplicados, conciliación, reembolsos y disputas.
4. **Multimedia:** capacidad R2, subidas, procesamiento, validación, descargas, archivos huérfanos y tráfico.
5. **Seguridad:** accesos anómalos, fallos de autenticación, cambios de roles, operaciones administrativas y accesos excepcionales.
6. **Copias:** ejecución diaria, integridad, retención y pruebas de restauración.
7. **Informes:** informe mensual de disponibilidad, usuarios, socios, pagos, consumo multimedia, errores, seguridad y copias.

Se mantienen los objetivos de copias aprobados: frecuencia diaria, retención de 30 días, RPO máximo de 24 horas, RTO máximo de 48 horas y pruebas trimestrales de restauración. Las copias de Supabase y R2 deberán ser independientes y recuperables de forma coordinada.

Se priorizarán las herramientas incluidas en Supabase y Cloudflare si sus prestaciones y límites vigentes son suficientes. No se incorporarán plataformas de pago adicionales sin estudiar su necesidad y coste.

## 9. Decisiones y dependencias pendientes

La arquitectura consolidada no cierra las siguientes cuestiones:

### 9.1 Infraestructura y proveedores
- Región, proyecto y plan de Supabase.
- Proyecto y configuración efectiva de Cloudflare Pages.
- Cuenta, buckets, políticas y configuración R2.
- Proveedor de correo transaccional.
- Plataforma externa para JH TV.
- Método, proveedor, ubicación, cifrado y coste de las copias de seguridad.
- Confirmación de si desarrollo y previsualización compartirán proyecto Supabase de pruebas o tendrán proyectos separados.

### 9.2 Datos, permisos y privacidad
- Esquema SQL, tablas, claves, índices, restricciones y migraciones.
- Políticas RLS detalladas y pruebas de autorización.
- Catálogos de estados y reglas técnicas de membresías y pagos.
- Plazos de conservación de registros, mensajes, datos de pagos y documentación administrativa.
- Procedimientos de ejercicio de derechos, supresión y anonimización.
- Recuperación de la cuenta de administrador principal y continuidad administrativa.

### 9.3 Multimedia
- Confirmación técnica de formatos, resolución y límites de vídeo pendientes en APP 1.6.
- Número de vídeos permitido por publicación.
- Duración de URLs firmadas, caché y revocación.
- Precedencia de privacidad cuando un archivo se asocia a varios contenidos.
- Buckets, prefijos, antimalware, procesamiento, alertas y recuperación.
- Tratamiento de imágenes editoriales del blog, grupos oficiales y destacados.

### 9.4 Operación y seguridad
- Endpoints, protocolos y contratos de integración.
- Gestión de secretos y rotación de credenciales.
- Umbrales y frecuencia de alertas.
- Conservación y acceso a registros.
- Procedimientos de respuesta a incidentes.
- Protección efectiva de ramas y automatización de despliegues.
- Conciliación de reembolsos, disputas y pagos con activaciones pendientes.

Estas cuestiones deberán clasificarse y ordenarse en APP 1.7.3. No se presume que los servicios externos estén configurados.

## 10. Límites y autorización

Este documento consolida decisiones de diseño aprobadas. No autoriza:
- Programar ni modificar código.
- Crear ramas, proyectos, cuentas, buckets o servicios.
- Contratar planes o incurrir en gastos.
- Configurar DNS, HTTPS, claves, webhooks, políticas o despliegues.
- Modificar la web comercial o sus sistemas de pago.
- Utilizar datos reales en entornos de prueba sin aprobación y protección adecuadas.

Cualquier implementación requerirá una decisión y autorización específica, manteniendo el procedimiento de control de cambios del proyecto.

## 11. Documentos de referencia de APP 1.7.2

- `APP_JABALI_HUNTERS_SOCIAL_DECISION_ARQUITECTURA_GENERAL_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_FRONTERAS_SEGURIDAD_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_COMUNICACIONES_COMPONENTES_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_MODULOS_DATOS_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_SEGURIDAD_PRIVACIDAD_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_DESPLIEGUE_ENTORNOS_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_MONITORIZACION_MANTENIMIENTO_v1.0.md`

## 12. Registro de aprobación

El usuario aprobó las conclusiones de la auditoría documental de APP 1.7.2 y autorizó preparar este documento consolidado. Su aprobación como documento de referencia no equivale a autorización de implementación ni sustituye las decisiones específicas que deban adoptarse sobre las cuestiones pendientes.
