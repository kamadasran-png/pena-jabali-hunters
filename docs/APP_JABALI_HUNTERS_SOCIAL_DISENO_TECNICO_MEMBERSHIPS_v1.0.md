# JABALÍ HUNTERS SOCIAL — DISEÑO TÉCNICO DE MEMBERSHIPS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.3.2 — Periodos de membresía  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento define el diseño técnico inicial de `public.memberships`, entidad que conserva los periodos de vigencia de la condición de socio de Jabalí Hunters Social.

Cada periodo será un registro independiente. Las renovaciones no sobrescribirán ni modificarán los periodos históricos.

La cuota social aprobada es de 19,90 € por doce meses. La renovación es manual, sin cargos automáticos.

La aprobación de este documento no autoriza crear tablas, ejecutar SQL, configurar Supabase o Stripe, programar, desplegar ni contratar servicios.

## 2. Relación con la identidad del socio

Cada membresía activada estará vinculada a `members.id` mediante `member_id`. Durante una primera incorporación, el periodo podrá existir en estado `PENDIENTE` con `member_id` nulo, porque la identidad institucional y el número de socio solo se crean después de confirmar el primer pago.

La nulabilidad queda limitada a ese caso: una membresía pendiente de primera alta, vinculada a una solicitud aprobada. En cuanto se confirma el pago, el backend crea la identidad `members`, asigna el número de socio y vincula la membresía en una única operación atómica. Desde la activación, `member_id` será obligatorio y no podrá quedar nulo.

Las renovaciones y los reingresos verificados ya disponen de identidad institucional, por lo que `member_id` será obligatorio también en sus periodos pendientes. La membresía pertenece a la identidad institucional del socio, no al perfil social; la existencia o integridad de `profiles` no condicionará su vigencia.

Una persona que reingrese tras una caducidad conservará su identidad institucional y número histórico cuando la administración haya verificado que se trata de la misma persona. El nuevo periodo se registrará como una nueva fila.

## 3. Campos y tipos propuestos

Nombre: `public.memberships`.

| Campo | Tipo PostgreSQL | Nulabilidad | Valor predeterminado / regla |
|---|---|---|---|
| `id` | `UUID` | NOT NULL | PK; generado por el sistema |
| `member_id` | `UUID` | NULL solo mientras la primera alta esté pendiente | FK a `members(id)`; obligatorio al activar |
| `membership_request_id` | `UUID` | NULL en renovaciones ordinarias | FK a `membership_requests(id)`; referencia la solicitud de alta o reingreso cuando corresponda |
| `fecha_inicio` | `DATE` | NULL hasta activación | Primer día de vigencia, incluido |
| `fecha_fin` | `DATE` | NULL hasta activación | Último día de vigencia, incluido |
| `importe` | `NUMERIC(10,2)` | NOT NULL | Importe del periodo; cuota ordinaria aprobada: 19,90 € |
| `estado` | `VARCHAR(20)` | NOT NULL | Estado del periodo |
| `fecha_activacion` | `TIMESTAMPTZ` | NULL | Instante de activación efectiva |
| `fecha_caducidad` | `TIMESTAMPTZ` | NULL | Instante en que termina la vigencia |
| `fecha_creacion` | `TIMESTAMPTZ` | NOT NULL | Momento de creación del registro |
| `fecha_cancelacion` | `TIMESTAMPTZ` | NULL | Momento de cancelación administrativa |
| `cancelado_por` | `UUID` | NULL | FK a `auth.users(id)`; responsable de la cancelación |
| `motivo_cancelacion` | `TEXT` | NULL | Motivo justificado de la cancelación |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()` |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()`; actualizado por backend o trigger |

Los campos de cancelación se incorporan para conservar la trazabilidad exigida por la regla aprobada de cancelación administrativa. No representan una nueva facultad de cancelación automática.

## 4. Estados de la membresía

Se proponen los siguientes valores cerrados:

- `PENDIENTE`: periodo registrado, pero todavía no activado.
- `ACTIVA`: periodo activado y dentro de su vigencia.
- `CADUCADA`: periodo cuya vigencia ha terminado.
- `CANCELADA`: periodo anulado por decisión administrativa justificada.
- `REEMBOLSADA`: periodo cuyo pago ha sido reembolsado íntegramente y que deja de estar vigente.

El estado del periodo y el estado de la operación económica son conceptos distintos. El estado del pago se conservará en `payments`; el reembolso no borrará el registro del pago ni el de la membresía.

Las transiciones autorizadas y su implementación se detallarán en el diseño del circuito de pagos y de las operaciones administrativas.

## 5. Reglas de vigencia

### 5.1 Duración ordinaria

La duración aprobada es de doce meses.

`fecha_inicio` será el primer día válido y `fecha_fin` el último día válido; ambos extremos se consideran incluidos.

La fecha final se calculará como el día inmediatamente anterior al aniversario de doce meses de la fecha de inicio. Por ejemplo, un periodo iniciado el 15 de octubre finalizará el 14 de octubre del año siguiente.

El cálculo deberá contemplar correctamente los límites de mes y los años bisiestos. La regla de calendario se implementará de forma uniforme en backend y base de datos.

### 5.2 Primera activación

La membresía solo podrá activarse cuando concurran:
1. Solicitud aprobada por la administración.
2. Pago confirmado de forma fiable por el backend a partir de la notificación verificada de Stripe.
3. Operación de activación completada de forma segura e idempotente.

La redirección del navegador o una página de éxito de Stripe no constituyen prueba suficiente de pago.

La fecha de inicio del primer periodo será la fecha de activación efectiva tras la confirmación fiable del pago.

### 5.3 Renovación anticipada

La renovación anticipada estará permitida durante los últimos 30 días de vigencia del periodo activo.

La renovación será manual y no generará cargos automáticos.

El nuevo periodo comenzará el día siguiente a la fecha de fin del periodo vigente. No se solaparán periodos ni se perderán días ya pagados.

### 5.4 Reingreso tras caducidad

Cuando el periodo anterior haya caducado, la nueva membresía comenzará en la fecha de activación efectiva tras confirmarse el nuevo pago.

La administración verificará la identidad histórica antes de recuperar el número de socio. No se recuperarán días de periodos caducados ni se creará una segunda identidad institucional para la misma persona verificada.

## 6. Cancelación administrativa

La administración podrá cancelar una membresía por causa justificada.

Toda cancelación deberá conservar:
- fecha y hora de cancelación;
- usuario responsable;
- motivo de la decisión.

Los campos `fecha_cancelacion`, `cancelado_por` y `motivo_cancelacion` permitirán mantener esta trazabilidad.

La cancelación no eliminará la fila ni el historial de pagos. La matriz de permisos, las causas admisibles, el procedimiento de comunicación y los posibles efectos económicos se concretarán en el diseño de administración y pagos.

## 7. Reembolsos

Cuando se confirme un reembolso íntegro del pago asociado, la membresía pasará al estado `REEMBOLSADA` y dejará de estar vigente.

El reembolso deberá proceder de una confirmación fiable del proveedor y ser procesado por backend. No se considerará reembolsada por una acción del navegador o una petición no verificada.

El registro de `payments` conservará el importe, la operación y el estado económico correspondiente. La membresía conservará su historial y su estado final.

Los reembolsos parciales y su efecto sobre la vigencia no quedan definidos en este apartado y deberán resolverse al diseñar `payments` y las reglas económicas.

## 8. Claves, restricciones e índices propuestos

- Clave primaria sobre `id`.
- Clave foránea `member_id` hacia `members(id)`.
- Clave foránea `membership_request_id` hacia `membership_requests(id)`.
- Clave foránea `cancelado_por` hacia `auth.users(id)`.
- Restricción de estado para admitir exclusivamente los cinco valores definidos.
- `importe` no podrá ser negativo.
- Cuando el periodo esté activado, `member_id`, `fecha_inicio` y `fecha_fin` deberán existir; `fecha_fin` no podrá ser anterior a `fecha_inicio`.
- `member_id` solo podrá ser nulo en un periodo `PENDIENTE` de primera incorporación, con `membership_request_id` asociado y antes de crear la identidad institucional.
- Los periodos pendientes de renovación o reingreso deberán tener `member_id` desde su creación.
- Una membresía cancelada deberá conservar fecha, responsable y motivo de cancelación.
- Índice por `member_id` para consultar el historial de periodos del socio.
- Se estudiará una restricción que impida periodos activos solapados para una misma identidad.

La estrategia concreta para evitar solapamientos y resolver operaciones simultáneas se definirá en las migraciones, sin asumir que una validación exclusiva de frontend sea suficiente.

## 9. Seguridad y auditoría

- El usuario podrá consultar la información de su propia membresía mediante una superficie segura.
- El usuario no podrá modificar directamente fechas, importe, estado ni identidad vinculada.
- La activación, caducidad, cancelación y reembolso se ejecutarán mediante operaciones autorizadas de backend.
- Los permisos administrativos se ajustarán a los roles aprobados: el gestor de socios actuará dentro de sus atribuciones y el administrador principal conservará la supervisión.
- Las operaciones relevantes deberán dejar trazabilidad suficiente.
- La política RLS y la separación de datos visibles y administrativos se definirán en el apartado de seguridad.

## 10. Cuestiones pendientes

1. Tratamiento exacto de periodos iniciados en el último día de mes y de fechas de aniversario no existentes.
2. Estados y transiciones detalladas, incluidas las operaciones automáticas de caducidad.
3. Efectos económicos y administrativos de una cancelación.
4. Tratamiento de reembolsos parciales.
5. Restricción técnica definitiva contra solapamientos y concurrencia.
6. Relación exacta con `payments`, eventos Stripe e idempotencia.
7. Política RLS y matriz detallada de permisos.
8. Avisos de caducidad y comunicación de renovaciones.

## 11. Criterio de cierre

Quedan aprobados:
- un registro independiente por cada periodo de membresía;
- la relación de cada periodo activado con `members`;
- la excepción temporal y estrictamente limitada de `member_id` nulo para la primera alta pendiente, con vinculación obligatoria al activar;
- la cuota ordinaria de 19,90 € por doce meses y la renovación manual;
- la definición inclusiva de las fechas de inicio y fin;
- la ventana de renovación anticipada de los últimos 30 días;
- el comienzo del nuevo periodo al día siguiente de finalizar el anterior;
- el inicio de un periodo de reingreso tras caducidad al confirmarse el nuevo pago;
- el estado `REEMBOLSADA` tras reembolso íntegro confirmado, con pérdida de vigencia;
- la cancelación administrativa justificada y registrada con fecha, responsable y motivo;
- la conservación íntegra del historial.

Las cuestiones expresamente pendientes deberán resolverse en los apartados posteriores antes de implementar el flujo.

**Resultado:** APP 2.1.3.2 — DISEÑO DE `memberships`: APROBADO Y DOCUMENTADO.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni Stripe ni iniciado programación.
