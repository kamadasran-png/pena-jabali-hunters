# JABALÍ HUNTERS SOCIAL — DISEÑO TÉCNICO DE MEMBERS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.2.2 — Identidad, perfiles y socios: tabla `members`  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento define el diseño técnico inicial de la entidad `members`, que representa la identidad institucional e histórica de socio de una persona.

Se mantienen separados:
- `auth.users`: cuenta y autenticación.
- `profiles`: perfil personal.
- `members`: identidad institucional permanente de socio.
- `memberships`: periodos individuales de vigencia de la condición de socio.

La aprobación no autoriza crear tablas, ejecutar SQL, configurar Supabase, programar, desplegar ni contratar servicios.

## 2. Principios aprobados

1. Cada persona tendrá una única identidad institucional de socio.
2. Una cuenta podrá existir sin identidad de socio y sin membresía.
3. El número oficial será único, personal, permanente y no reutilizable.
4. El número se asignará al activarse la primera membresía, después de la validación administrativa y de la confirmación fiable del primer pago.
5. La caducidad de una membresía no elimina la identidad ni libera el número.
6. El reingreso de la misma persona conservará el número histórico tras verificar su identidad.
7. Las renovaciones y reingresos generarán o actualizarán periodos en `memberships`, no nuevas identidades en `members`.
8. La numeración de socio será independiente de las tarjetas comerciales de caza de la web.
9. Los datos administrativos serán privados y las operaciones sensibles deberán ser trazables.

## 3. Tabla propuesta

Nombre: `public.members`.

| Campo | Tipo PostgreSQL | Nulabilidad | Valor predeterminado / regla |
|---|---|---|---|
| `id` | `UUID` | NOT NULL | PK; generado por el sistema |
| `user_id` | `UUID` | NOT NULL | FK a `auth.users(id)`; UNIQUE |
| `numero_socio` | `BIGINT` | NOT NULL | Único, positivo, asignado por backend |
| `fecha_alta_historica` | `DATE` | NOT NULL | Fecha de primera activación de la identidad de socio |
| `estado` | `VARCHAR(20)` | NOT NULL | Uno de los estados aprobados; valor inicial según flujo de activación |
| `fecha_validacion` | `TIMESTAMPTZ` | NULL | Fecha de validación administrativa |
| `validado_por` | `UUID` | NULL | FK a `auth.users(id)`, administrador que validó |
| `observaciones` | `TEXT` | NULL | Notas administrativas privadas |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()` |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()`; actualización controlada por backend o trigger |

## 4. Claves, relaciones y restricciones

### 4.1 Clave primaria

`id` será la clave primaria técnica de la entidad, independiente del número oficial de socio.

### 4.2 Vinculación con la cuenta

`user_id` referenciará `auth.users(id)` y tendrá una restricción UNIQUE. Así, una misma cuenta no podrá tener más de una identidad institucional.

La restricción no detecta por sí sola que una misma persona haya creado varias cuentas. La prevención y resolución de duplicados entre cuentas distintas requerirá un procedimiento administrativo de identificación.

### 4.3 Número oficial

`numero_socio` tendrá:
- restricción UNIQUE;
- restricción CHECK para exigir un valor positivo;
- asignación exclusiva en backend mediante una secuencia controlada;
- protección frente a modificaciones ordinarias y reasignaciones.

La secuencia numérica podrá dejar saltos si una operación falla o se revierte. No se rellenarán huecos ni se reutilizarán números.

### 4.4 Validación administrativa

`validado_por` referenciará `auth.users(id)`. La aplicación deberá comprobar que la cuenta vinculada dispone del rol administrativo autorizado para validar socios. La mera existencia de una cuenta no le concede ese permiso.

La política de borrado de las referencias a cuentas no se resolverá mediante cascadas automáticas. Deberá respetar conservación, trazabilidad y el procedimiento de baja o anonimización.

## 5. Formato y presentación del número

El valor almacenado será un entero positivo, por ejemplo `125`.

La presentación podrá utilizar un prefijo y relleno visual, por ejemplo `JH-000125`. El prefijo `JH-` y los ceros de relleno no forman parte del valor numérico almacenado.

Este diseño no fija que el carnet deba utilizar necesariamente esa presentación; establece que la representación visual no alterará el identificador numérico permanente.

## 6. Estados administrativos aprobados

La columna `estado` admitirá exclusivamente:

- `VALIDADO`: identidad institucional comprobada y aceptada por la administración.
- `EN_REVISION`: existe una cuestión administrativa pendiente de resolución.
- `BLOQUEADO`: existe una decisión administrativa que impide operar normalmente con esa identidad.

La caducidad no será un estado de `members`. Corresponde a cada periodo de la entidad `memberships`.

Las transiciones permitidas, los motivos de bloqueo, la revisión y el desbloqueo se concretarán en el diseño de estados y operaciones administrativas. No se permitirá que el propio usuario cambie su estado institucional.

El estado inicial y el momento exacto de creación del registro deberán coordinarse con el flujo de validación, confirmación de pago y activación. La identidad y el número oficial solo se crearán/asignarán cuando se cumplan las condiciones aprobadas para la primera activación.

## 7. Asignación y conservación del número

1. La administración verifica la identidad y aprueba la solicitud.
2. El sistema recibe y verifica de forma fiable la confirmación del primer pago.
3. El backend comprueba que no existe ya una identidad institucional para esa persona/cuenta.
4. Si es la primera incorporación, el sistema crea la identidad y asigna el siguiente número disponible de la secuencia.
5. La operación debe ser atómica y protegida frente a reintentos o eventos de pago duplicados.
6. Si la persona ya tuvo una identidad y se acredita que es la misma, se conserva su número histórico; se registra un nuevo periodo en `memberships`.
7. La caducidad de la membresía no modifica ni elimina `members` ni libera el número.

La comprobación de identidad en reingresos no se basará únicamente en coincidencia de nombre. El procedimiento administrativo deberá definir qué evidencias son suficientes y cómo se documenta la decisión.

## 8. Privacidad, permisos y auditoría

- `numero_socio` no será editable por el usuario.
- `estado`, `fecha_validacion`, `validado_por` y `observaciones` serán campos administrativos protegidos.
- Las observaciones no se expondrán en perfiles ni consultas públicas.
- La asignación, corrección excepcional, bloqueo y desbloqueo requerirán autorización y trazabilidad.
- Los permisos definitivos se implementarán mediante RLS y operaciones de backend; su diseño detallado sigue pendiente.
- Las tarjetas comerciales de caza y sus numeraciones permanecerán fuera de esta entidad y de este circuito.

## 9. Índices

Índices y restricciones de unicidad iniciales:
- índice de clave primaria sobre `id`;
- índice UNIQUE sobre `user_id`;
- índice UNIQUE sobre `numero_socio`.

No se proponen índices adicionales hasta conocer las consultas administrativas reales.

## 10. Cuestiones pendientes para apartados posteriores

1. Matriz RLS y permisos detallados para lectura y modificación.
2. Procedimiento de detección de una misma persona con varias cuentas.
3. Evidencias y protocolo de verificación de identidad en reingresos.
4. Transiciones, motivos y trazabilidad de los estados administrativos.
5. Operación atómica de asignación, idempotencia y tratamiento de eventos de pago duplicados.
6. Política de conservación, supresión y anonimización de identidades y registros.
7. Reglas exactas de baja de cuenta y conservación de referencias históricas.
8. Diseño de `memberships` y su relación con `members`.

## 11. Criterio de cierre

Quedan aprobados el diseño inicial de campos y tipos, las claves y restricciones, el almacenamiento numérico y la presentación separada del número, los tres estados administrativos y la regla de asignación únicamente tras validación y confirmación fiable del primer pago.

Las cuestiones enumeradas como pendientes deberán resolverse en los apartados técnicos correspondientes antes de crear tablas o implementar operaciones.

**Resultado:** APP 2.1.2.2 — DISEÑO DE `members`: APROBADO Y DOCUMENTADO.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni iniciado programación.
