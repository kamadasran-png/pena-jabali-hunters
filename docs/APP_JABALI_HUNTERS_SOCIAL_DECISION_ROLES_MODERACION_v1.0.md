# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE ADMINISTRACIÓN, ROLES Y MODERACIÓN

**Apartado:** APP 1.5.6 — Roles, permisos y moderación  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Objeto

Este documento registra la aprobación conceptual de los roles administrativos, sus responsabilidades, el sistema de denuncias y moderación, el registro de auditoría y las reglas generales de seguridad de Jabalí Hunters Social.

La aprobación no constituye una configuración técnica de permisos ni autoriza crear tablas, modificar Supabase o iniciar programación.

## 2. Roles administrativos aprobados

Se mantienen cuatro roles diferenciados:

### 2.1 Administrador principal

Responsable del control general de la aplicación. Tendrá capacidad para:

- Gestionar usuarios y cuentas administrativas.
- Asignar y retirar roles administrativos.
- Gestionar identidades de socios y membresías.
- Supervisar la información de pagos y sus incidencias.
- Gestionar los grupos oficiales.
- Consultar informes y registros de auditoría.
- Gestionar la configuración general.
- Resolver las suspensiones definitivas propuestas por moderación.

Será el único rol con autoridad para asignar o retirar roles administrativos. Se establece que habrá un único administrador principal activo. Podrá designarse un sustituto mediante un procedimiento controlado, cuya operativa y medidas de recuperación se definirán en el diseño técnico.

### 2.2 Moderador

Responsable de la convivencia y el cumplimiento de las normas comunitarias. Podrá:

- Revisar publicaciones, comentarios, perfiles y otros contenidos denunciados.
- Gestionar denuncias y documentar su resolución.
- Ocultar provisionalmente contenidos cuando sea necesario conforme a las normas.
- Emitir advertencias.
- Proponer suspensiones definitivas al administrador principal.
- Gestionar incidencias de convivencia dentro de sus permisos.

No podrá gestionar pagos, modificar números oficiales de socio, asignar roles administrativos ni imponer por sí solo suspensiones definitivas.

### 2.3 Editor

Responsable de los contenidos institucionales y editoriales. Podrá:

- Crear y editar artículos.
- Gestionar contenidos de JH TV.
- Publicar contenidos destacados.
- Administrar los contenidos editoriales autorizados.
- Preparar publicaciones institucionales.

No podrá gestionar socios, pagos, roles administrativos ni decisiones de moderación.

### 2.4 Gestor de socios

Responsable de la gestión administrativa de las membresías. Podrá:

- Revisar solicitudes de incorporación.
- Validar identidades conforme al procedimiento establecido.
- Tramitar y resolver solicitudes dentro de sus atribuciones.
- Consultar periodos de membresía.
- Revisar incidencias administrativas de socios.
- Gestionar renovaciones administrativas.

No podrá modificar pagos confirmados, asignar roles administrativos ni cambiar la configuración general. La asignación del número oficial se realizará mediante el flujo controlado de la aplicación, sin posibilidad de escoger o alterar libremente números.

## 3. Matriz conceptual de permisos

| Función | Administrador principal | Moderador | Editor | Gestor de socios |
|---|---|---|---|---|
| Usuarios | Gestión completa | Consulta limitada y actuaciones de moderación | Sin acceso administrativo | Consulta necesaria para sus funciones |
| Socios y membresías | Gestión completa | Sin acceso | Sin acceso | Gestión administrativa |
| Pagos | Supervisión y gestión autorizada | Sin acceso | Sin acceso | Consulta necesaria para tramitar membresías |
| Publicaciones | Gestión completa | Moderación | Contenido editorial | Sin acceso |
| Denuncias | Supervisión y resolución | Gestión | Sin acceso | Sin acceso |
| Blog y JH TV | Supervisión | Sin acceso | Gestión editorial | Sin acceso |
| Grupos oficiales | Gestión | Moderación | Sin acceso, salvo contenido editorial autorizado | Sin acceso |
| Roles administrativos | Asignación y retirada | Sin acceso | Sin acceso | Sin acceso |
| Configuración general | Gestión | Sin acceso | Sin acceso | Sin acceso |

La matriz es conceptual. Los permisos granulares, restricciones y excepciones se especificarán en el diseño técnico y en las políticas de acceso.

## 4. Denuncias — reports

Cualquier usuario registrado podrá denunciar, conforme al procedimiento de la plataforma:

- Publicaciones.
- Comentarios.
- Fotografías y vídeos.
- Perfiles.
- Mensajes privados.
- Comportamientos abusivos.

Se aprueban los siguientes campos conceptuales:

- **id:** identificador de la denuncia.
- **reporter_id:** usuario denunciante.
- **reported_user_id:** usuario denunciado, cuando pueda identificarse.
- **tipo_objeto:** clase de contenido u objeto denunciado.
- **objeto_id:** identificador del contenido u objeto.
- **motivo:** motivo de la denuncia.
- **descripcion:** explicación adicional.
- **estado:** situación de la denuncia, contemplando pendiente, revisada, resuelta o archivada.
- **asignado_a:** moderador responsable, cuando se asigne.
- **fecha_denuncia:** fecha de presentación.
- **fecha_resolucion:** fecha de cierre, cuando corresponda.

Las denuncias serán confidenciales y solo estarán disponibles para las personas autorizadas a gestionarlas. Se evitará revelar la identidad del denunciante al denunciado, salvo que exista una obligación legal que lo exija.

## 5. Acciones de moderación — moderation_actions

Se aprueba registrar las actuaciones de moderación, incluyendo:

- Advertencia.
- Ocultación provisional de contenido.
- Retirada de contenido.
- Suspensión temporal, conforme a los permisos que se definan.
- Propuesta de suspensión definitiva.
- Aprobación o rechazo de una suspensión definitiva por el administrador principal.
- Bloqueo de cuenta, conforme al procedimiento aplicable.
- Cierre de denuncia.
- Rehabilitación de cuenta o contenido.

Cada actuación deberá registrar, como mínimo:

- Responsable que la ejecuta.
- Fecha y hora.
- Motivo.
- Tipo de actuación.
- Usuario o contenido afectado.
- Referencia a la denuncia o expediente relacionado, cuando exista.
- Resultado o estado de la actuación.

Las suspensiones definitivas requerirán propuesta del moderador y autorización del administrador principal. Las decisiones y sus fundamentos quedarán registrados. La retirada o finalización posterior de una sanción no borrará su historial.

## 6. Registro de auditoría — audit_logs

Se aprueba conceptualmente un registro protegido de acciones sensibles, que incluirá:

- Cambios de roles administrativos.
- Validaciones de socios.
- Asignaciones de números oficiales.
- Modificaciones de membresías.
- Cambios relevantes en pagos o reembolsos.
- Suspensiones, bloqueos y rehabilitaciones.
- Cambios de configuración.
- Accesos excepcionales a información restringida cuando proceda.

El registro deberá conservar quién realizó la acción, cuándo, qué objeto se vio afectado y el resultado. Estará protegido frente a modificaciones ordinarias de usuarios y administradores. Los mecanismos técnicos de integridad, acceso y conservación se definirán posteriormente.

## 7. Reglas de seguridad aprobadas

1. Existirá un único administrador principal activo.
2. El administrador principal será el único rol autorizado para asignar o retirar roles administrativos.
3. Un sustituto podrá designarse mediante procedimiento controlado; los detalles de sucesión y recuperación se definirán técnicamente.
4. El moderador podrá gestionar denuncias y proponer suspensiones definitivas, pero estas requerirán autorización del administrador principal.
5. El editor no podrá modificar información de socios ni pagos.
6. El gestor de socios no podrá asignar roles ni modificar pagos confirmados.
7. Las actuaciones sensibles quedarán registradas en el sistema de auditoría.
8. Las denuncias serán confidenciales y su acceso estará limitado por función.
9. No se utilizarán cuentas administrativas compartidas; cada responsable tendrá su propia cuenta.
10. La autenticación multifactor será obligatoria para todos los roles administrativos: administrador principal, moderador, editor y gestor de socios.
11. Los accesos a información especialmente restringida, incluidos los mensajes privados denunciados, deberán limitarse al propósito legítimo correspondiente y quedar trazados.

## 8. Alcance y límites de la aprobación

Quedan aprobados los cuatro roles, sus responsabilidades conceptuales, la matriz inicial de permisos, el sistema de denuncias, las acciones de moderación, el registro de auditoría y las reglas generales de seguridad descritas.

Quedan pendientes de definición técnica:

- Permisos granulares y políticas RLS.
- Procedimiento de sustitución y recuperación del administrador principal.
- Estados, plazos y criterios de las sanciones.
- Procedimiento de apelación o revisión de decisiones de moderación.
- Detalle de accesos excepcionales a mensajes privados.
- Integridad, retención y protección técnica de los registros de auditoría.
- Configuración y método de autenticación multifactor.

Esta aprobación no autoriza crear tablas, modificar Supabase, configurar autenticación ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** estructura administrativa de cuatro roles aceptada, con un único administrador principal, suspensiones definitivas sujetas a su autorización y autenticación multifactor obligatoria para todos los responsables administrativos.
