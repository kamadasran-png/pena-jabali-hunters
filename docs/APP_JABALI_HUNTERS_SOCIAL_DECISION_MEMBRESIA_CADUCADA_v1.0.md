# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE MEMBRESÍAS CADUCADAS

**Apartado:** APP 1.5.1 — Modelo conceptual de datos  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Decisión aprobada

Cuando una persona no renueve su cuota anual, conservará su cuenta de usuario gratuita. La caducidad de la membresía no supondrá la eliminación automática de la cuenta ni de su perfil.

## 2. Efectos de la caducidad

Al finalizar el periodo de membresía sin renovación:

- La membresía pasará a estado **CADUCADA**.
- La persona conservará su cuenta y podrá acceder a las funciones permitidas a usuarios registrados gratuitos.
- Perderá los permisos y funciones exclusivos de los socios activos.
- Sus publicaciones, fotografías y demás contenidos no se eliminarán automáticamente por el mero hecho de caducar la membresía.
- El número histórico de socio quedará reservado y no podrá asignarse a otra persona.

## 3. Separación de estados

La cuenta de usuario y la membresía se gestionarán como elementos independientes:

- **Cuenta:** podrá permanecer activa aunque la membresía esté caducada.
- **Membresía:** tendrá su propio estado y fechas de vigencia.
- **Número de socio:** será único, histórico y no reutilizable.

La renovación manual podrá generar un nuevo periodo de vigencia asociado al historial de membresía de esa misma persona, manteniendo la trazabilidad de los periodos anteriores.

## 4. Privacidad y conservación de datos

La no eliminación automática por caducidad no significa conservación ilimitada e incondicional. La aplicación deberá respetar la política de privacidad y conservación que se defina, así como las solicitudes válidas de acceso, rectificación, supresión u otros derechos aplicables.

La eliminación o anonimización de datos por motivos legales, de privacidad o por solicitud válida se tratará mediante un procedimiento específico. No se resolverá borrando indiscriminadamente el historial de socios ni reasignando números históricos.

## 5. Alcance

Esta decisión aprueba el comportamiento funcional ante la no renovación y orienta el futuro modelo de datos. No autoriza crear tablas, modificar Supabase ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** cuenta, perfil e historial se conservan al caducar la membresía, sujetos a las obligaciones de privacidad y conservación aplicables.
