# JABALÍ HUNTERS SOCIAL — INTEGRACIÓN DE SOLICITUDES, MEMBERSHIPS Y PAYMENTS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.3.4 — Integración del ciclo de membresía y pagos  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento define las reglas de integración entre las entidades:

- `membership_requests`: solicitudes de incorporación y sus resoluciones administrativas.
- `memberships`: periodos individuales de membresía.
- `payments`: intentos y resultados de las operaciones económicas.

Las tres entidades tienen responsabilidades diferenciadas. Una solicitud aprobada no equivale a un pago; un pago confirmado no debe duplicar periodos; y un periodo de membresía no sustituye al historial económico.

Los pagos de membresía social permanecerán separados de los pagos de la web comercial.

La aprobación de este documento no autoriza crear tablas, ejecutar SQL, configurar Supabase o Stripe, programar, desplegar ni contratar servicios.

## 2. Relación entre las entidades

### 2.1 Solicitud y membresía

Se incorporará a `memberships` el campo:

| Campo | Tipo PostgreSQL | Nulabilidad | Función |
|---|---|---|---|
| `membership_request_id` | `UUID` | NULL | FK a `membership_requests(id)`; identifica la solicitud que originó el periodo cuando exista |

El campo será nullable porque las renovaciones ordinarias no requieren una nueva solicitud administrativa.

En altas iniciales y reingresos, el periodo deberá conservar la referencia a la solicitud aprobada que permitió iniciar el proceso. Para la primera alta, `member_id` podrá permanecer nulo mientras el periodo esté pendiente; el backend creará la identidad `members`, asignará el número y vinculará el periodo en la operación de activación. En renovaciones y reingresos verificados, `member_id` existirá desde el inicio.

### 2.2 Membresía y pagos

Cada registro de `payments` estará vinculado a un único registro de `memberships`.

Una membresía podrá tener varios intentos de pago, incluidos intentos fallidos o abandonados. Sin embargo, solo podrá existir un cobro confirmado válido que financie y active ese periodo.

Los intentos se conservarán individualmente, sin reutilizar registros ni sobrescribir operaciones anteriores.

## 3. Alta inicial y reingreso

El flujo propuesto queda definido así:

1. El usuario autenticado presenta una solicitud en `membership_requests`.
2. La administración revisa y aprueba o rechaza la solicitud.
3. Tras la aprobación, el backend crea un periodo de membresía en estado `PENDIENTE`, vinculado a la solicitud mediante `membership_request_id`.
4. El usuario inicia el pago en Stripe.
5. Cada intento se registra en `payments`.
6. Stripe envía una notificación; el backend verifica su autenticidad, importe, moneda, usuario, operación y correspondencia con el periodo.
7. Tras confirmar de forma fiable el cobro, el backend completa la activación de la membresía.
8. En una primera alta se crea la identidad institucional y se asigna el número de socio. En un reingreso, la administración verifica la identidad histórica y se conserva el número anterior.

La aprobación administrativa autoriza continuar al pago, pero no activa la membresía ni asigna por sí sola el número de socio.

## 4. Renovación ordinaria

La renovación anticipada estará permitida durante los últimos 30 días del periodo activo.

Un socio validado podrá iniciar directamente la renovación dentro de esa ventana, sin presentar una nueva solicitud administrativa, siempre que su situación no esté bloqueada y no exista otra circunstancia que requiera revisión.

El backend preparará un nuevo registro de `memberships` en estado `PENDIENTE`. Al confirmarse el pago, el nuevo periodo comenzará el día siguiente a la fecha de fin del periodo vigente.

La renovación será manual y no generará cargos automáticos. Cada periodo permanecerá como un registro independiente.

## 5. Membresías pendientes y reintentos

El registro de membresía se creará en estado `PENDIENTE` antes de iniciar el proceso de pago.

Si el usuario abandona Checkout, la sesión caduca o el intento falla:
- el periodo pendiente no se borrará automáticamente;
- el intento de pago conservará su registro y estado;
- podrá iniciarse otro intento conforme a las reglas de pago;
- no se activará la membresía mientras no exista confirmación fiable.

Las reglas de caducidad, limpieza lógica o cierre administrativo de periodos pendientes se definirán en el diseño operativo posterior. No se eliminará historial económico para simplificar el proceso.

## 6. Un único cobro efectivo por periodo

Cada periodo de membresía admitirá como máximo un pago confirmado válido.

Los distintos intentos fallidos podrán permanecer asociados al mismo periodo. Si se detectan dos cobros efectivos para un único periodo:
- no se creará otra membresía;
- cada cobro realmente efectuado conservará su estado económico `CONFIRMADO`;
- el cobro duplicado se marcará adicionalmente con `estado_revision = EN_REVISION`;
- los cobros efectivos no se etiquetarán como fallidos solo por estar sujetos a revisión;
- se conservarán las referencias de Stripe y la trazabilidad;
- la administración podrá conciliar la operación y decidir el eventual reembolso conforme al procedimiento económico.

La unicidad deberá garantizarse en backend y base de datos, no solo mediante controles de interfaz.

## 7. Activación atómica e idempotente

La confirmación del pago y la activación de la membresía deberán coordinarse mediante operaciones seguras del backend.

El mecanismo deberá garantizar que:
Los eventos recibidos de Stripe se conservarán en una entidad auxiliar `stripe_events`, con identificador externo único, tipo de evento, fechas relevantes, estado de procesamiento y referencia al pago cuando pueda determinarse. Se conservarán los datos mínimos necesarios para trazabilidad y recuperación, sin almacenar datos completos de tarjetas ni información sensible innecesaria.

- un mismo evento de Stripe no se procese dos veces con efectos duplicados;
- un mismo cobro no active más de una membresía;
- una repetición o recuperación de un proceso interrumpido no genere un nuevo pago, socio o periodo;
- si el cobro se confirmó pero la activación falló, el sistema pueda reanudarla sin solicitar un segundo cobro;
- el estado final de pago y membresía sea coherente y auditable.

La implementación deberá utilizar transacciones y claves de idempotencia adecuadas. El diseño exacto de funciones, restricciones y tratamiento de concurrencia se concretará en los apartados técnicos de backend e integración con Stripe.

## 8. Reglas de seguridad y autoridad

- El cliente no podrá declarar un pago confirmado ni activar una membresía.
- La aprobación o rechazo de solicitudes corresponderá a los roles administrativos autorizados.
- La renovación directa estará disponible solo para socios validados que cumplan las condiciones aprobadas.
- Las fechas, importes, estados y relaciones entre solicitud, membresía y pago serán controlados por backend.
- Los cobros dudosos, duplicados o contradictorios no producirán nuevas activaciones automáticas.
- Las operaciones administrativas y económicas deberán conservar trazabilidad.
- La matriz RLS y los permisos detallados se definirán en los apartados de seguridad.

## 9. Cuestiones pendientes

1. Reglas concretas para caducidad, cancelación y cierre de periodos pendientes.
2. Tratamiento de pagos confirmados tardíamente cuando el periodo pendiente haya sido cerrado o cancelado.
3. Diseño técnico de transacciones, funciones backend y restricciones únicas.
4. Procedimiento de conciliación y devolución de cobros duplicados.
5. Matriz de permisos para reactivar, cancelar o resolver incidencias.
6. Notificaciones al usuario durante solicitud, pago, activación y renovación.
7. Tratamiento de contracargos y reembolsos parciales.
8. Auditoría y conservación de eventos recibidos de Stripe.

## 10. Criterio de cierre

Quedan aprobados:
- la referencia nullable `membership_request_id` en `memberships`;
- la vinculación de altas iniciales y reingresos con su solicitud administrativa;
- la ausencia de nueva solicitud para renovaciones ordinarias de socios validados dentro de los últimos 30 días;
- la creación del periodo `PENDIENTE` antes de iniciar el pago;
- la conservación de intentos fallidos y abandonados;
- un único cobro confirmado válido por periodo;
- la revisión de cobros duplicados sin crear periodos adicionales;
- la activación segura, transaccional e idempotente;
- la recuperación de activaciones interrumpidas sin volver a cobrar;
- la separación entre solicitudes, periodos de membresía e historial de pagos.

Las cuestiones expresamente pendientes deberán resolverse en los apartados posteriores antes de implementar el flujo.

**Resultado:** APP 2.1.3.4 — INTEGRACIÓN DE SOLICITUDES, MEMBERSHIPS Y PAYMENTS: APROBADA Y DOCUMENTADA.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni Stripe ni iniciado programación.
