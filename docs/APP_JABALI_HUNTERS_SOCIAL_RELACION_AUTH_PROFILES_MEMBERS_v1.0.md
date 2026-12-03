# JABALÍ HUNTERS SOCIAL — RELACIÓN ENTRE AUTH.USERS, PROFILES Y MEMBERS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.2.3 — Relación entre cuenta, perfil e identidad institucional  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento consolida las relaciones técnicas entre:
- `auth.users`: cuenta y autenticación gestionadas por Supabase Auth.
- `profiles`: perfil personal.
- `members`: identidad institucional e histórica de socio.

La aprobación no autoriza crear tablas, ejecutar SQL, configurar Supabase, programar, desplegar ni contratar servicios.

## 2. Modelo relacional aprobado

Las tablas `profiles` y `members` referenciarán directamente `auth.users(id)`. No existirá una dependencia de `members` respecto de `profiles`.

### 2.1 Cuenta y perfil

- Relación conceptual: una cuenta puede tener cero o un perfil.
- `profiles.user_id` será simultáneamente PK y FK hacia `auth.users(id)`.
- La cuenta podrá existir antes de que el usuario complete su perfil.
- Los datos del perfil no determinan la condición de socio.

### 2.2 Cuenta e identidad de socio

- Relación conceptual: una cuenta puede tener cero o una identidad institucional.
- `members.user_id` será FK hacia `auth.users(id)` y tendrá restricción UNIQUE.
- `members.id` será la clave primaria técnica de la identidad.
- La identidad solo se creará y el número se asignará al activarse la primera membresía, una vez completadas la validación administrativa y la confirmación fiable del primer pago.
- La caducidad de la membresía no elimina la identidad ni libera el número.
- El reingreso de la misma persona conserva el número histórico tras verificar su identidad.

### 2.3 Independencia entre perfil e identidad

No se establecerá una relación directa obligatoria entre `profiles` y `members`. Ambas entidades se vinculan a la misma cuenta mediante `auth.users.id`.

Así, un perfil incompleto, una modificación de datos personales o una incidencia en el perfil no debe eliminar ni alterar el historial institucional del socio.

## 3. Restricciones de integridad aprobadas

1. `profiles.user_id` será PK y FK de `auth.users.id`.
2. `members.id` será PK.
3. `members.user_id` será FK de `auth.users.id` y tendrá restricción UNIQUE.
4. Una cuenta no podrá tener más de un perfil ni más de una identidad institucional de socio.
5. El usuario no podrá modificar su número oficial ni su estado institucional.
6. No se permitirá cambiar ordinariamente la cuenta vinculada a una identidad de socio.
7. No se aplicará borrado automático en cascada desde `auth.users` hacia `profiles` o `members`.

Las restricciones anteriores no detectan por sí solas que una misma persona haya creado varias cuentas distintas. La detección y resolución de duplicidades requerirá un procedimiento administrativo de identificación.

## 4. Comportamiento ante situaciones de cuenta

| Situación | Cuenta | Perfil | Identidad de socio |
|---|---|---|---|
| Registro gratuito | Se crea | Puede estar pendiente | No existe |
| Completa su perfil | Activa | Existe | No existe, salvo que ya se haya incorporado como socio |
| Primera activación de membresía | Activa | Se conserva | Se crea tras validación y pago confirmado |
| Caducidad de cuota | Puede seguir activa | Se conserva | Se conserva; caduca el periodo de membresía |
| Reingreso | Activa | Se conserva | Se recupera la misma identidad tras verificar a la persona |
| Cambio de correo | Se conserva | Sin cambios por ese hecho | Sin cambios |
| Bloqueo de cuenta | Bloqueada | Se conserva | Se conserva; no se elimina por el bloqueo |

El bloqueo de la cuenta no implica por sí mismo que la membresía haya caducado. Son estados independientes que deberán coordinarse mediante reglas de autorización.

## 5. Eliminación definitiva de cuenta: conservación controlada

Se aprueba la alternativa A como criterio general:

- La baja no provocará borrados en cascada.
- La cuenta podrá quedar bloqueada o sin acceso mientras se tramita la solicitud.
- Se conservará la integridad de las referencias y del historial institucional durante el procedimiento.
- Se anonimizarán o suprimirán los datos personales que corresponda, de acuerdo con las obligaciones legales, los plazos de conservación y los derechos de la persona.
- Se conservarán únicamente los datos cuya conservación tenga una base legítima y durante el plazo que corresponda.
- La conservación del número histórico no justifica conservar indefinidamente todos los datos personales.
- Cualquier desvinculación excepcional entre una identidad histórica y una cuenta se someterá a un procedimiento posterior, autorizado y auditado.

Este criterio no determina todavía qué campos concretos se anonimizan, los plazos ni el mecanismo técnico de baja. Esos aspectos se resolverán en el diseño de conservación, supresión y anonimización.

## 6. Seguridad y auditoría

- El acceso a los datos privados de perfil se limitará al titular y a procesos administrativos expresamente autorizados.
- La identidad institucional y sus campos administrativos tendrán acceso restringido.
- La asignación, bloqueo, desbloqueo, corrección excepcional o desvinculación deberán quedar trazados.
- Los permisos definitivos, RLS y operaciones de backend se diseñarán en los apartados de seguridad correspondientes.
- Los cambios de correo o de credenciales de autenticación no modificarán por sí solos la identidad histórica de socio.

## 7. Cuestiones pendientes para etapas posteriores

1. Procedimiento de detección y resolución de una misma persona con varias cuentas.
2. Protocolo y evidencias para verificar identidad en reingresos.
3. Procedimiento de baja, anonimización y supresión, campo por campo y con plazos.
4. Procedimiento excepcional para desvincular una identidad histórica de una cuenta.
5. Matriz RLS, vistas seguras y permisos de lectura y escritura.
6. Coordinación de estados de cuenta, identidad institucional y periodos de membresía.
7. Auditoría y conservación de los registros administrativos.

## 8. Criterio de cierre

Quedan aprobadas las relaciones directas de `profiles` y `members` con `auth.users`, las cardinalidades, restricciones de unicidad, independencia entre perfil e identidad institucional, reglas ante bloqueo y caducidad, ausencia de borrado en cascada y conservación controlada con anonimización de los datos que corresponda.

Los procedimientos técnicos y legales enumerados como pendientes deberán definirse antes de implementar operaciones de baja o exponer datos mediante la API.

**Resultado:** APP 2.1.2.3 — RELACIÓN ENTRE `auth.users`, `profiles` Y `members`: APROBADA Y DOCUMENTADA.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni iniciado programación.
