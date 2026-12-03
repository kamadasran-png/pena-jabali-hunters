# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE SEGURIDAD, PRIVACIDAD Y PROTECCIÓN DE DATOS

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Apartado:** Paso 5 — Seguridad, privacidad y protección de datos de extremo a extremo  
**Versión:** 1.0  
**Estado:** APROBADA

## 1. Decisión aprobada

Se aprueba el marco general de seguridad y privacidad organizado en siete capas. Este marco consolida las decisiones previas y no amplía los privilegios de administración.

## 2. Protección de cuentas y sesiones

- Supabase Auth gestionará la autenticación.
- Las contraseñas no se almacenarán en la base de datos de la aplicación como texto legible.
- Se establecerán mecanismos de recuperación de cuenta.
- Las sesiones deberán poder revocarse.
- Los roles administrativos tendrán autenticación multifactor (MFA) obligatoria.
- Las operaciones sensibles podrán requerir comprobaciones adicionales.

## 3. Permisos según el tipo de usuario

Se mantienen los estados principales:
- Visitante: consulta de contenidos públicos.
- Usuario registrado gratuito: participación en funciones generales.
- Socio validado: funciones generales y ventajas exclusivas de socio.

La condición de socio no sustituye los permisos de privacidad ni concede acceso automático a perfiles, mensajes o álbumes privados.

## 4. Privacidad de perfiles y publicaciones

Se mantienen los niveles aprobados:
- Público.
- Usuarios registrados.
- Seguidores autorizados.
- Grupo.
- Privado.

Las comprobaciones de acceso se realizarán en el servidor mediante RLS y los mecanismos de autorización correspondientes. La interfaz no será el mecanismo de seguridad.

## 5. Mensajería privada

- Solo los participantes autorizados podrán consultar una conversación.
- Los moderadores no tendrán acceso ordinario e indiscriminado a mensajes privados.
- Los accesos excepcionales requerirán una causa legítima y quedarán auditados.
- Las notificaciones evitarán exponer contenido privado innecesario.
- La primera versión mantendrá conversaciones individuales, sin conversaciones grupales.

## 6. Seguridad multimedia

Se mantienen las decisiones aprobadas en APP 1.6:
- Archivos privados en R2.
- Autorización temporal de subida y descarga.
- Eliminación de metadatos EXIF sensibles, incluido GPS.
- Validación del archivo real, formato y tamaño.
- Análisis de archivos potencialmente maliciosos.
- Cuarentena antes de publicar.
- Eliminación lógica y recuperación durante 30 días.
- Comprobación de referencias antes del borrado físico.

## 7. Administración y moderación

Se mantienen los roles aprobados:
- Administrador principal.
- Moderador.
- Editor.
- Gestor de socios.

Se aprueban estas reglas:
1. Cada rol tendrá exclusivamente los permisos necesarios para sus funciones.
2. Las actuaciones administrativas importantes quedarán registradas.
3. Los accesos excepcionales a información privada tendrán justificación, alcance limitado y trazabilidad.

## 8. Conservación y eliminación de datos

- La caducidad de una membresía no elimina la cuenta.
- Las publicaciones y fotografías no desaparecen por perder la condición de socio.
- Los archivos eliminados tendrán un periodo de recuperación de 30 días.
- La eliminación de cuentas tendrá un procedimiento específico de supresión o anonimización.
- Las copias de seguridad estarán sujetas a su propia política de conservación y recuperación.

Quedan pendientes de definición los plazos concretos de conservación de registros, mensajes, datos de pagos y documentación administrativa, así como los procedimientos de ejercicio de derechos.

## 9. Límites de esta aprobación

Esta decisión establece el marco general de arquitectura. No sustituye la definición posterior de políticas RLS, pruebas de seguridad, evaluación de cumplimiento RGPD y procedimientos técnicos. No autoriza programación, configuración, despliegues, contratación ni cambios en servicios externos.
