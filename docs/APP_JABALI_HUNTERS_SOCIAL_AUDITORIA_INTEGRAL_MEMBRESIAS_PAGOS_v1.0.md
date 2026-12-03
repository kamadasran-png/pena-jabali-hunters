# JABALÍ HUNTERS SOCIAL — AUDITORÍA INTEGRAL DEL CICLO DE MEMBRESÍA Y PAGOS

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.3.5 — Auditoría integral del ciclo de membresía  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO; CORRECCIONES DOCUMENTADAS  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Esta auditoría contrasta el diseño de solicitudes, identidad de socio, periodos de membresía, pagos e integración del ciclo de alta y renovación.

La revisión detectó cuatro incompatibilidades o insuficiencias que el usuario ha aprobado corregir:

1. La primera membresía pendiente puede existir antes de que exista la identidad institucional `members`.
2. Los eventos de Stripe requieren un registro independiente y deduplicación persistente.
3. El estado económico de un pago debe separarse de su estado de revisión.
4. Debe definirse cuándo una solicitud aprobada deja de bloquear nuevas solicitudes.

Las correcciones de este documento prevalecen sobre cualquier redacción contradictoria de versiones anteriores de los documentos técnicos afectados.

La aprobación no autoriza crear tablas, ejecutar SQL, configurar Supabase o Stripe, programar, desplegar, modificar DNS ni contratar servicios.

## 2. Corrección 1 — Identidad institucional y membresía pendiente

### Decisión aprobada

El campo `memberships.member_id` podrá ser nulo únicamente durante una primera incorporación que esté pendiente de pago y activación, y que esté vinculada a una solicitud aprobada mediante `membership_request_id`.

Reglas:

- En la primera alta, el backend puede crear el periodo `PENDIENTE` antes de que exista una fila en `members`.
- En ese único caso, `member_id` permanecerá temporalmente nulo.
- Tras la confirmación fiable del primer pago, el backend creará la identidad institucional `members`, asignará el número de socio y vinculará el periodo.
- La creación de identidad, asignación del número y activación/vinculación deberán completarse como una operación atómica e idempotente.
- Una membresía activada nunca podrá conservar `member_id` nulo.
- Las renovaciones y los reingresos verificados ya disponen de identidad institucional; por tanto, sus periodos pendientes tendrán `member_id` desde el principio.

La nulabilidad no permite membresías anónimas ni periodos activos sin identidad institucional.

## 3. Corrección 2 — Registro independiente de eventos Stripe

### Decisión aprobada

Se incorpora al inventario la entidad auxiliar `stripe_events`.

Su diseño inicial deberá contemplar, como mínimo:

| Campo conceptual | Función |
|---|---|
| `id` | Identificador interno del registro |
| `proveedor` | Proveedor del evento; inicialmente Stripe |
| `evento_externo_id` | Identificador único del evento en Stripe |
| `tipo_evento` | Tipo de evento recibido |
| `fecha_evento` | Fecha del evento comunicada por Stripe |
| `fecha_recepcion` | Momento de recepción en el backend |
| `estado_procesamiento` | Pendiente, procesado, error o en revisión |
| `payment_id` | Referencia al pago asociado, nullable si aún no puede determinarse |
| `fecha_procesamiento` | Momento en que terminó el procesamiento, si procede |

Reglas:

- `evento_externo_id` tendrá unicidad para impedir el procesamiento duplicado del mismo evento.
- El evento se registrará de forma persistente antes o durante su procesamiento, con protección frente a concurrencia.
- La repetición de un evento ya registrado no podrá generar un segundo efecto económico ni activar otra membresía.
- Los eventos podrán vincularse a `payments` cuando se identifique la operación correspondiente.
- Se conservarán los datos mínimos necesarios para trazabilidad, conciliación y recuperación.
- No se almacenarán datos completos de tarjetas ni información sensible innecesaria.
- Los detalles definitivos de campos, estados, retención, RLS y procesamiento se desarrollarán en el apartado técnico específico de `stripe_events`.

El campo único `referencia_evento` de `payments` deja de ser el mecanismo principal de historial de eventos. El historial completo residirá en `stripe_events`.

## 4. Corrección 3 — Separación del estado económico y del estado de revisión

### Decisión aprobada

La tabla `payments` tendrá dos dimensiones independientes.

**Estado económico (`estado`):**
- `PENDIENTE`
- `CONFIRMADO`
- `FALLIDO`
- `REEMBOLSADO`

**Estado de revisión (`estado_revision`):**
- `NORMAL`
- `EN_REVISION`
- `RESUELTA`

Reglas:

- Un pago efectivamente cobrado y verificado por Stripe conservará `estado = CONFIRMADO`, aunque exista una incidencia administrativa o técnica.
- Si ese cobro es duplicado, contradictorio o requiere investigación, se marcará además `estado_revision = EN_REVISION`.
- La revisión no transforma un cobro real en un pago fallido ni oculta el hecho económico.
- Si no puede verificarse que el dinero se haya cobrado, no se marcará como `CONFIRMADO`; se conservará el estado económico que corresponda y se abrirá la revisión.
- Un cobro duplicado en revisión no generará una segunda membresía ni una segunda activación.
- El cierre de una incidencia podrá reflejarse mediante `estado_revision = RESUELTA`, sin reescribir el historial económico.

## 5. Corrección 4 — Finalización de solicitudes aprobadas

### Decisión aprobada

Una solicitud `APROBADA` seguirá contando como no resuelta mientras no exista una membresía vinculada y activada tras la confirmación fiable del pago.

Cuando la activación se complete:

- la solicitud conservará el estado histórico `APROBADA`;
- dejará de contar como pendiente de resolución a efectos de impedir nuevas solicitudes;
- la nueva solicitud solo procederá cuando exista una situación que lo permita, como el reingreso después de la caducidad de una membresía anterior.

No se añadirá un estado económico a `membership_requests`. La solicitud conserva su resultado administrativo; el pago y la activación se consultan en sus entidades respectivas.

## 6. Documentos afectados y actualización

Las correcciones aprobadas se incorporan a los documentos técnicos existentes del repositorio:

1. `APP_JABALI_HUNTERS_SOCIAL_DISENO_TECNICO_MEMBERSHIPS_v1.0.md`: nulabilidad limitada de `member_id` para primera alta pendiente y obligación al activar.
2. `APP_JABALI_HUNTERS_SOCIAL_DISENO_TECNICO_PAYMENTS_v1.0.md`: separación de `estado` y `estado_revision`, y traslado del historial de eventos a `stripe_events`.
3. `APP_JABALI_HUNTERS_SOCIAL_INTEGRACION_SOLICITUDES_MEMBERSHIPS_PAYMENTS_v1.0.md`: coordinación de primera alta, eventos persistidos y cobros duplicados.
4. `APP_JABALI_HUNTERS_SOCIAL_DISENO_TECNICO_MEMBERSHIP_REQUESTS_v1.0.md`: definición del momento en que una solicitud aprobada deja de bloquear otra.
5. `APP_JABALI_HUNTERS_SOCIAL_INVENTARIO_ENTIDADES_BD_v1.0.md`: incorporación de `stripe_events` al inventario auxiliar.

Esta auditoría constituye la referencia de reconciliación entre esos documentos. Si alguna versión anterior contiene una regla incompatible, prevalecen las correcciones aquí aprobadas y sus actualizaciones.

## 7. Cuestiones que siguen pendientes

La auditoría no cierra todavía los siguientes diseños:

1. Diseño técnico completo de `stripe_events`, catálogo de eventos, transacciones y recuperación.
2. Restricciones definitivas de integridad, unicidad y concurrencia.
3. Tratamiento de pagos confirmados tardíamente si el periodo pendiente fue cancelado o cerrado.
4. Reembolsos parciales, contracargos y disputas.
5. Reglas completas de caducidad y cierre de membresías pendientes.
6. Matriz RLS, permisos administrativos y superficies de consulta seguras.
7. Procedimientos de conciliación, auditoría y conservación de eventos y pagos.

Estos asuntos deberán resolverse en los apartados técnicos correspondientes antes de implementar el flujo.

## 8. Resultado de auditoría

**Resultado:** APP 2.1.3.5 — AUDITORÍA INTEGRAL DEL CICLO DE MEMBRESÍA Y PAGOS: APROBADA Y DOCUMENTADA.

Quedan reconciliadas las cuatro observaciones aprobadas y actualizados los documentos afectados. El bloque APP 2.1.3 puede considerarse cerrado en su diseño funcional y lógico inicial, con las cuestiones técnicas pendientes enumeradas en este documento.

**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni Stripe; no se ha iniciado programación ni se ha modificado la web comercial.
