# JABALÍ HUNTERS SOCIAL — DISEÑO TÉCNICO DE PAYMENTS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.3.3 — Historial de pagos  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento define el diseño técnico inicial de `public.payments`, entidad que conserva los intentos y resultados de las operaciones económicas vinculadas a las membresías de Jabalí Hunters Social.

Los pagos sociales estarán separados de los pagos de la web comercial: tarjetas, cotos, productos y otras operaciones comerciales no se registrarán en esta tabla.

La cuota social ordinaria aprobada es de 19,90 € por doce meses, con renovación manual y sin cargos automáticos.

La aprobación de este documento no autoriza crear tablas, ejecutar SQL, configurar Supabase o Stripe, programar, desplegar ni contratar servicios.

## 2. Campos y tipos propuestos

Nombre: `public.payments`.

| Campo | Tipo PostgreSQL | Nulabilidad | Valor predeterminado / regla |
|---|---|---|---|
| `id` | `UUID` | NOT NULL | PK; generado por el sistema |
| `membership_id` | `UUID` | NOT NULL | FK a `memberships(id)` |
| `user_id` | `UUID` | NOT NULL | FK a `auth.users(id)`; pagador |
| `proveedor` | `VARCHAR(20)` | NOT NULL | Proveedor de pago; inicialmente `STRIPE` |
| `stripe_session_id` | `TEXT` | NULL | Identificador de Stripe Checkout Session |
| `stripe_payment_intent_id` | `TEXT` | NULL | Identificador de PaymentIntent |
| `importe` | `NUMERIC(10,2)` | NOT NULL | Importe original de la operación |
| `moneda` | `CHAR(3)` | NOT NULL | Código ISO 4217; inicialmente `EUR` |
| `estado` | `VARCHAR(20)` | NOT NULL | Estado económico: `PENDIENTE`, `CONFIRMADO`, `FALLIDO` o `REEMBOLSADO` |
| `estado_revision` | `VARCHAR(20)` | NOT NULL | DEFAULT `NORMAL`; `NORMAL`, `EN_REVISION` o `RESUELTA` |
| `fecha_pago` | `TIMESTAMPTZ` | NULL | Momento de confirmación verificada |
| `fecha_reembolso` | `TIMESTAMPTZ` | NULL | Fecha de confirmación del reembolso |
| `importe_reembolsado` | `NUMERIC(10,2)` | NOT NULL | DEFAULT 0; importe acumulado reembolsado |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()` |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()`; actualizado por backend o trigger |

Los identificadores de Stripe se conservarán para conciliación, investigación de incidencias y prevención de duplicidades. Los campos específicos del proveedor podrán quedar vacíos en registros que todavía no hayan llegado a crear una sesión o una operación de pago.

## 3. Estados propuestos

Se proponen los siguientes valores cerrados:

- `PENDIENTE`: intento iniciado sin confirmación definitiva.
- `CONFIRMADO`: Stripe ha confirmado el cobro y el backend ha verificado y registrado correctamente la operación.
- `FALLIDO`: el intento no se ha completado.
- `REEMBOLSADO`: el importe completo ha sido devuelto y el reembolso ha sido confirmado.
El estado económico admite exclusivamente:
- `PENDIENTE`: el intento se ha iniciado, pero no existe confirmación definitiva del cobro.
- `CONFIRMADO`: Stripe ha confirmado el cobro y el backend ha verificado y registrado la operación.
- `FALLIDO`: el intento no se ha completado.
- `REEMBOLSADO`: el importe completo ha sido devuelto y el reembolso ha sido confirmado.

La revisión se representa en un campo independiente `estado_revision`:
- `NORMAL`: no hay incidencia pendiente.
- `EN_REVISION`: existe una discrepancia, duplicidad o incidencia que requiere comprobación.
- `RESUELTA`: la incidencia fue revisada y cerrada.

Así, un cobro que Stripe ha realizado realmente puede conservar `estado = CONFIRMADO` y, al mismo tiempo, `estado_revision = EN_REVISION`. La revisión administrativa nunca debe ocultar ni alterar el hecho económico del cobro.

El estado de `payments` es independiente del estado de `memberships`. Ambos registros deberán coordinarse mediante operaciones de backend seguras.

## 4. Historial de intentos

1. Cada intento de pago tendrá un registro independiente.
2. Un intento fallido no se borrará ni se reutilizará para un intento posterior.
3. Un nuevo intento generará un nuevo registro y, cuando corresponda, nuevos identificadores de Stripe.
4. Los registros económicos conservarán la trazabilidad de cada operación.
5. Los importes originales no se sobrescribirán para reflejar reembolsos; estos se registrarán por separado mediante `importe_reembolsado` y `fecha_reembolso`.

## 5. Confirmación segura de pagos

Un pago solo podrá considerarse confirmado cuando el backend procese y verifique una notificación auténtica de Stripe.

El proceso deberá comprobar, como mínimo:

- autenticidad y firma de la notificación recibida;
- correspondencia de la sesión y la operación de pago;
- importe esperado y moneda;
- usuario pagador y membresía a la que corresponde;
- que el pago no haya sido procesado anteriormente.

La redirección del navegador, una página de éxito o una petición procedente del cliente no constituyen prueba suficiente de pago.

La fecha `fecha_pago` reflejará el momento de confirmación verificada que se adopte como referencia en la implementación.

## 6. Prevención de duplicidades e idempotencia

Un mismo cobro confirmado solo podrá producir una activación de membresía.

Los eventos repetidos de Stripe deberán ser inocuos: si un evento ya fue procesado, su repetición no podrá crear otro pago confirmado, otra activación ni otro periodo.

Se deberán establecer restricciones únicas sobre los identificadores de evento y de operación de Stripe que correspondan, así como un mecanismo de idempotencia en backend.

Un intento de pago no podrá asociarse a una membresía o usuario distinto de los previstos al crear la operación.

La estrategia concreta de restricciones, claves de idempotencia y tratamiento de eventos concurrentes se definirá en el diseño de integración con Stripe y en las migraciones.

## 7. Incidencias y recuperación

Si Stripe confirma un pago, pero el backend no consigue completar la activación de la membresía, el sistema deberá conservar la confirmación y permitir recuperar el proceso sin cobrar de nuevo al usuario.

Cuando exista una discrepancia entre Stripe y la base de datos, o no pueda verificarse una operación, se marcará `estado_revision = EN_REVISION`. El estado económico reflejará únicamente lo que pueda acreditarse: no se marcará como `CONFIRMADO` un cobro cuya realización no haya sido verificada.

Si Stripe confirma un segundo cobro efectivo para un periodo que ya tiene otro cobro válido, ambos hechos económicos se conservarán: el segundo pago podrá figurar como `CONFIRMADO` y `estado_revision = EN_REVISION`. No generará otra membresía ni otra activación. La eventual devolución se resolverá por el procedimiento autorizado.

Una operación dudosa no activará una membresía hasta que se resuelva la incidencia con evidencia fiable.

El procedimiento de conciliación, reintentos internos, alertas y recuperación se desarrollará en el diseño de integración y operaciones.

## 8. Reembolsos

### 8.1 Reembolso íntegro

Cuando se confirme un reembolso total:
- se conservará el importe original;
- `importe_reembolsado` reflejará el total devuelto;
- se registrará `fecha_reembolso`;
- el pago pasará a `REEMBOLSADO`;
- la membresía asociada pasará a `REEMBOLSADA` y dejará de estar vigente, conforme al diseño aprobado de `memberships`.

### 8.2 Reembolso parcial

El reembolso parcial se registrará sin alterar el importe original. El caso quedará sujeto a revisión y no cambiará automáticamente la vigencia de la membresía.

El tratamiento definitivo de los reembolsos parciales y su efecto económico y administrativo se decidirá en un apartado posterior.

### 8.3 Trazabilidad

Los reembolsos deberán basarse en confirmaciones fiables del proveedor y ser procesados por backend. No se considerarán válidos por una acción del navegador o una solicitud no verificada.

## 9. Relaciones, restricciones e índices propuestos

- Clave primaria sobre `id`.
- Clave foránea `membership_id` hacia `memberships(id)`.
- Clave foránea `user_id` hacia `auth.users(id)`.
- Restricción de `estado` para admitir exclusivamente `PENDIENTE`, `CONFIRMADO`, `FALLIDO` y `REEMBOLSADO`.
- Restricción de `estado_revision` para admitir exclusivamente `NORMAL`, `EN_REVISION` y `RESUELTA`.
- `importe` deberá ser mayor que cero.
- `importe_reembolsado` no podrá ser negativo ni superar el importe original.
- `moneda` se almacenará en formato de tres caracteres ISO 4217.
- Índice por `membership_id` para consultar las operaciones de un periodo.
- Índice por `user_id` para consultar el historial del pagador.
- Restricciones únicas para las referencias externas de Stripe que deban identificar una única operación o evento.

La estrategia definitiva de unicidad deberá contemplar valores nulos y los distintos estados del ciclo de pago.

## 10. Seguridad, privacidad y permisos

- El usuario podrá consultar sus propias operaciones mediante una superficie segura.
- El usuario no podrá modificar directamente importe, moneda, estado, referencias externas ni fechas de confirmación o reembolso.
- Las modificaciones económicas y transiciones de estado se realizarán exclusivamente mediante operaciones autorizadas de backend.
- Los permisos administrativos se ajustarán a los roles aprobados.
- Los datos de pago se limitarán a la información necesaria para conciliación y trazabilidad; no se almacenarán datos completos de tarjetas.
- La política RLS, auditoría y visibilidad de datos se concretarán en los apartados de seguridad.

## 11. Cuestiones pendientes

1. Modelo definitivo de reembolsos parciales y su efecto sobre la membresía.
2. Tratamiento de disputas, contracargos y pagos reclamados.
3. Diseño de la entidad auxiliar `stripe_events` para conservar los eventos recibidos y su procesamiento.
4. Catálogo detallado de eventos Stripe que se aceptarán.
5. Restricciones únicas concretas para sesiones e intenciones de pago.
6. Procedimiento de conciliación y recuperación ante fallos parciales.
7. Reglas de caducidad de sesiones y de intentos pendientes.
8. Política de conservación de registros y datos económicos.
9. Matriz RLS y permisos administrativos detallados.
10. Tratamiento de pagos confirmados tardíamente o recibidos después de una cancelación.

## 12. Criterio de cierre

Quedan aprobados:
- un registro independiente por cada intento de pago;
- conservación de intentos fallidos y de su historial;
- confirmación exclusivamente mediante notificación auténtica de Stripe verificada por backend;
- comprobación de importe, moneda, usuario y operación;
- idempotencia y prevención de activaciones duplicadas;
- conservación y recuperación de pagos confirmados ante fallos de activación;
- separación entre estado económico y estado de revisión; cobros efectivos duplicados conservados como `CONFIRMADO` y marcados `EN_REVISION` cuando corresponda;
- conservación del importe original y registro separado de reembolsos;
- reembolso íntegro confirmado con estado `REEMBOLSADO` y pérdida de vigencia de la membresía;
- revisión de reembolsos parciales sin cambio automático de vigencia;
- separación absoluta entre pagos sociales y operaciones comerciales de la web.

Las cuestiones expresamente pendientes deberán resolverse en los apartados posteriores antes de implementar el flujo.

**Resultado:** APP 2.1.3.3 — DISEÑO DE `payments`: APROBADO Y DOCUMENTADO.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni Stripe ni iniciado programación.
