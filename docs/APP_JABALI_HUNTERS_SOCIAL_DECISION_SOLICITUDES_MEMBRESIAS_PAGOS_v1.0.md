# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE SOLICITUDES, MEMBRESÍAS Y PAGOS

**Apartado:** APP 1.5.4 — Campos y reglas de solicitudes, membresías y pagos  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Objeto

Este documento registra la aprobación conceptual de las entidades, campos y reglas de gestión de solicitudes de incorporación, periodos de membresía y pagos de Jabalí Hunters Social.

La aprobación no constituye un esquema SQL definitivo ni autoriza crear tablas, configurar Supabase, modificar Stripe o iniciar programación.

## 2. Solicitudes de incorporación — membership_requests

Cada solicitud tendrá un expediente propio y contemplará, como mínimo, los siguientes campos conceptuales:

- **id:** identificador único de la solicitud.
- **user_id:** cuenta de usuario que presenta la solicitud.
- **fecha_solicitud:** fecha de presentación.
- **estado:** situación de la solicitud; se contemplan pendiente, aprobada, rechazada y retirada.
- **fecha_resolucion:** fecha de resolución administrativa.
- **resuelto_por:** administrador que resuelve.
- **motivo_rechazo:** explicación privada cuando corresponda.
- **observaciones:** anotaciones administrativas privadas.

La aprobación administrativa de una solicitud no activa por sí sola la membresía. Para completar el alta deberá confirmarse el pago conforme al procedimiento establecido.

## 3. Membresías — memberships

Cada periodo de vigencia tendrá un registro independiente y contemplará, como mínimo:

- **id:** identificador único del periodo.
- **member_id:** identidad institucional de socio a la que pertenece.
- **fecha_inicio:** comienzo de la vigencia.
- **fecha_fin:** final previsto de la vigencia.
- **importe:** cuota correspondiente al periodo.
- **estado:** situación del periodo; se contemplan pendiente, activa, caducada, cancelada y reembolsada, según las reglas que se concreten.
- **fecha_activacion:** momento en que se activa.
- **fecha_caducidad:** momento en que finaliza la vigencia.
- **fecha_creacion:** fecha de creación del registro.

### 3.1 Duración y comienzo del periodo

La cuota aprobada es de **19,90 euros por 12 meses**, con renovación manual y sin cargos automáticos.

Para una primera alta, los 12 meses comenzarán cuando, tras la validación administrativa, el pago haya sido confirmado de forma fiable y la membresía sea activada por el backend.

En un reingreso tras una membresía caducada, el nuevo periodo comenzará al confirmarse el nuevo pago. La activación deberá realizarse como consecuencia de esa confirmación fiable.

### 3.2 Renovación anticipada

Se permitirá la renovación durante los últimos **30 días** del periodo vigente.

Cuando la renovación anticipada se haya pagado y confirmado correctamente, el nuevo periodo quedará registrado, pero su fecha de inicio será el día siguiente al final del periodo vigente. Así se conservarán los días ya pagados y no se solaparán periodos.

La renovación seguirá siendo manual: no habrá cargos automáticos ni renovación silenciosa.

### 3.3 Reingreso tras caducidad

Si una persona vuelve después de que su membresía haya caducado:

- Se conservará su identidad institucional y su número histórico, tras verificar que se trata de la misma persona.
- Se creará un nuevo periodo de membresía.
- El nuevo periodo comenzará al confirmarse el nuevo pago.
- No se recuperarán ni añadirán días del periodo anterior.
- Los periodos anteriores permanecerán en el historial, sujetos a las reglas de privacidad y conservación aplicables.

Cada renovación o reingreso generará un nuevo registro de periodo; no se sobrescribirá el historial de membresías anteriores.

## 4. Pagos — payments

Cada operación económica tendrá su propio registro y contemplará, como mínimo:

- **id:** identificador interno del pago.
- **membership_id:** periodo de membresía al que corresponde.
- **user_id:** usuario que realiza el pago.
- **proveedor:** proveedor de pago; para la cuota social se utilizará Stripe.
- **stripe_session_id:** identificador de la sesión de pago, cuando exista.
- **stripe_payment_intent_id:** identificador de la operación de pago, cuando exista.
- **importe:** cantidad de la operación.
- **moneda:** moneda de la operación; la cuota se expresará en EUR.
- **estado:** situación del pago; se contemplan pendiente, confirmado, fallido, reembolsado y en revisión.
- **fecha_pago:** fecha de confirmación del pago.
- **referencia_evento:** referencia del evento de Stripe que permita mantener trazabilidad.

## 5. Confirmación, activación y recuperación

- La aplicación no activará una membresía por el mero hecho de que el navegador muestre una página de pago satisfactorio.
- La activación dependerá de una confirmación fiable de Stripe recibida y procesada por el backend.
- El procesamiento deberá ser idempotente: la recepción repetida de una misma notificación no podrá generar pagos o membresías duplicados.
- Si Stripe confirma el pago y se produce un fallo posterior en la aplicación, deberá existir un mecanismo de recuperación que permita completar la activación sin volver a cobrar.
- Los pagos duplicados, fallidos o reembolsados deberán quedar registrados y no podrán crear por sí solos periodos activos indebidos.
- Los reembolsos no borrarán el historial económico; sus efectos sobre el estado de la membresía deberán quedar trazados y sujetos a reglas administrativas.

## 6. Avisos y gestión administrativa

Se aprueba como requisito funcional que:

- La administración pueda consultar solicitudes, pagos y periodos anteriores según sus permisos.
- El usuario reciba confirmación de alta una vez completada la activación.
- El sistema pueda avisar de la próxima caducidad con antelación.
- Los avisos no impliquen renovación ni cobro automático.

El calendario exacto y los canales de aviso se definirán en un apartado posterior.

## 7. Separación de sistemas comerciales

Los pagos de membresía social se gestionarán separadamente de los pagos de tarjetas de caza, reservas y otros servicios comerciales de la web. Esta decisión no modifica los circuitos comerciales existentes.

## 8. Alcance y límites de la aprobación

Quedan aprobados conceptualmente las entidades, campos y reglas descritos para solicitudes, membresías y pagos.

Quedan pendientes de diseño técnico y aprobación:

- Tipos de datos, longitudes, claves y restricciones.
- Cardinalidades y relaciones técnicas definitivas.
- Catálogo completo de estados y transiciones.
- Tratamiento detallado de cancelaciones, disputas y reembolsos.
- Configuración de Stripe, webhooks y mecanismos de recuperación.
- Políticas RLS, permisos y auditoría técnica.
- Calendario y canales concretos de avisos.

Esta aprobación no autoriza crear tablas, modificar Supabase o Stripe, configurar servicios ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** estructura conceptual de solicitudes, membresías y pagos aceptada con cuota anual de 19,90 euros, renovación manual y las reglas de vigencia aquí descritas.
