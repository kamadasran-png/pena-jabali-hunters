# JABALÍ HUNTERS SOCIAL — DISEÑO TÉCNICO DE MEMBERSHIP_REQUESTS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.3.1 — Solicitudes de incorporación  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento define el diseño técnico inicial de `membership_requests`, entidad que conserva cada solicitud de incorporación a Jabalí Hunters Social y su resolución administrativa.

La solicitud, su aprobación, el pago y la activación de la membresía son procesos diferenciados. La aprobación administrativa no activa por sí sola la membresía ni asigna el número oficial de socio.

La aprobación de este documento no autoriza crear tablas, ejecutar SQL, configurar Supabase o Stripe, programar, desplegar ni contratar servicios.

## 2. Campos y tipos propuestos

Nombre: `public.membership_requests`.

| Campo | Tipo PostgreSQL | Nulabilidad | Valor predeterminado / regla |
|---|---|---|---|
| `id` | `UUID` | NOT NULL | PK; generado por el sistema |
| `user_id` | `UUID` | NOT NULL | FK a `auth.users(id)`; solicitante |
| `fecha_solicitud` | `TIMESTAMPTZ` | NOT NULL | Momento de presentación, generado por servidor |
| `estado` | `VARCHAR(20)` | NOT NULL | `PENDIENTE`, `APROBADA`, `RECHAZADA` o `RETIRADA` |
| `fecha_resolucion` | `TIMESTAMPTZ` | NULL | Momento de aprobación o rechazo |
| `resuelto_por` | `UUID` | NULL | FK a `auth.users(id)`; administrador que resuelve |
| `motivo_rechazo` | `TEXT` | NULL | Motivo comunicable al solicitante; obligatorio al rechazar |
| `observaciones` | `TEXT` | NULL | Notas internas y privadas de administración |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()` |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()`; actualizado por backend o trigger |

## 3. Claves, relaciones y restricciones

1. `id` será la clave primaria.
2. `user_id` referenciará `auth.users(id)`.
3. `resuelto_por` referenciará `auth.users(id)`.
4. El usuario solicitante no podrá elegir ni modificar directamente el estado.
5. El estado admitirá exclusivamente los cuatro valores aprobados.
6. Una solicitud en estado `RECHAZADA` deberá tener motivo de rechazo.
7. Las solicitudes conservarán su historial; no se sobrescribirán solicitudes anteriores al presentar una nueva.
8. Se permitirá como máximo una solicitud no resuelta por cuenta. A estos efectos, una solicitud `PENDIENTE` o `APROBADA` cuyo circuito de pago aún no se haya completado contará como no resuelta.
9. La aprobación sin pago no crea una membresía activa ni una identidad de socio nueva.

La restricción de una solicitud no resuelta deberá implementarse de forma segura ante operaciones simultáneas. Su mecanismo SQL concreto se definirá en la etapa de migraciones.

## 4. Estados y significado

- `PENDIENTE`: solicitud presentada y pendiente de resolución.
- `APROBADA`: la administración autoriza al solicitante a continuar al circuito de pago.
- `RECHAZADA`: la administración deniega la solicitud; debe registrarse un motivo comunicable.
- `RETIRADA`: el solicitante retira la solicitud antes de que se complete su resolución.

Los estados y transiciones deberán cambiarse exclusivamente mediante operaciones autorizadas del backend. La matriz completa de transiciones y controles se detallará junto con las reglas de seguridad.

## 5. Reglas de presentación y tramitación

### 5.1 Solicitudes simultáneas

Una cuenta solo podrá mantener una solicitud no resuelta. Una solicitud aprobada que aún no haya completado el pago seguirá bloqueando la presentación de otra solicitud.

Una solicitud `APROBADA` seguirá contando como no resuelta mientras no exista una membresía vinculada y activada tras la confirmación fiable del pago. Cuando esa activación se complete, la solicitud conservará históricamente el estado `APROBADA`, pero dejará de contar como pendiente de resolución a efectos de impedir nuevas solicitudes. Una solicitud posterior solo procederá cuando exista una nueva situación que lo permita, como el reingreso tras la caducidad de una membresía anterior.

Una vez rechazada, retirada o completada mediante la activación, la solicitud dejará de bloquear otra solicitud cuando corresponda.

### 5.2 Rechazo y comunicación

El rechazo exigirá un motivo. El solicitante recibirá una explicación comunicable y suficiente para conocer la decisión.

Las observaciones internas de administración permanecerán separadas del motivo comunicado y nunca se expondrán al solicitante ni a otros usuarios.

### 5.3 Reingreso

Una persona cuya membresía anterior haya caducado podrá presentar una nueva solicitud.

La administración deberá comprobar que se trata de la misma persona. Si la identidad histórica queda acreditada, se conservará el mismo número oficial de socio y el nuevo periodo se registrará en `memberships`. No se creará una segunda identidad en `members`.

La coincidencia de nombre, por sí sola, no bastará para recuperar una identidad histórica.

### 5.4 Validez de una solicitud aprobada

La aprobación no tendrá, por ahora, una fecha de caducidad automática. La administración podrá revisar una solicitud aprobada que permanezca sin pago y resolver cómo continuar con ella conforme a sus atribuciones.

El plazo de validez, los avisos y la eventual retirada o cierre de solicitudes aprobadas sin pago se decidirán al diseñar el circuito completo de pagos y sus estados.

## 6. Flujo funcional y relación con pagos

1. El usuario autenticado presenta la solicitud.
2. El backend registra la solicitud en estado `PENDIENTE`.
3. El gestor de socios revisa y resuelve dentro de sus atribuciones; el administrador principal mantiene la supervisión general.
4. Si se aprueba, el usuario puede continuar al circuito de pago de la cuota social.
5. Si se rechaza, se registra el motivo comunicable y la fecha y responsable de resolución.
6. Si el usuario retira la solicitud antes de la resolución, queda registrada como `RETIRADA`.
7. La confirmación fiable de Stripe será procesada por backend. Solo después se activará la membresía conforme a las reglas aprobadas.
8. En la primera activación se creará la identidad institucional y se asignará el número oficial. En reingresos verificados se conservará la identidad y el número históricos.

La aprobación administrativa nunca se interpretará como confirmación de pago.

## 7. Permisos, privacidad y auditoría

- El titular podrá consultar sus solicitudes y presentar o retirar una solicitud cuando el estado lo permita.
- El titular no podrá modificar el estado, el responsable de resolución, las fechas administrativas ni las observaciones internas.
- El gestor de socios podrá revisar y resolver solicitudes dentro de sus atribuciones.
- El administrador principal conservará la supervisión general.
- `motivo_rechazo` será comunicable al solicitante; `observaciones` será exclusivamente interno.
- Las consultas y modificaciones administrativas deberán quedar protegidas por RLS y operaciones de backend.
- La identidad del responsable y el momento de resolución deberán conservarse para trazabilidad.
- Los permisos técnicos detallados y la política de auditoría se desarrollarán en sus apartados específicos.

## 8. Índices propuestos

- Índice de clave primaria sobre `id`.
- Índice sobre `user_id` para consultar el historial de solicitudes de una cuenta.
- Mecanismo de unicidad condicional para impedir más de una solicitud no resuelta por usuario, incluyendo solicitudes aprobadas aún pendientes de pago.

No se proponen índices adicionales hasta conocer las consultas reales de administración.

## 9. Cuestiones pendientes

1. Plazo de validez o revisión de solicitudes aprobadas sin pago.
2. Catálogo de transiciones y operaciones administrativas permitidas.
3. Notificaciones al solicitante y canales de comunicación.
4. Protocolo de verificación de identidad en reingresos.
5. Política RLS y matriz de permisos detallada.
6. Política de conservación, supresión y anonimización de solicitudes.
7. Integración técnica e idempotencia con pagos y activación de membresía.

## 10. Criterio de cierre

Quedan aprobados los campos y tipos iniciales, relaciones y restricciones, los cuatro estados, el límite de una solicitud no resuelta por cuenta, el motivo obligatorio y comunicable de rechazo, el tratamiento de reingresos y la ausencia de caducidad automática por ahora para solicitudes aprobadas sin pago.

Las cuestiones expresamente pendientes deberán resolverse en los apartados posteriores antes de implementar el flujo.

**Resultado:** APP 2.1.3.1 — DISEÑO DE `membership_requests`: APROBADO Y DOCUMENTADO.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni Stripe ni iniciado programación.
