# JABALÍ HUNTERS SOCIAL — DECISIÓN SOBRE CAMPOS DE USUARIOS, PERFILES E IDENTIDAD DE SOCIO

**Apartado:** APP 1.5.3 — Definición conceptual de campos: identidad y perfil  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO

## 1. Objeto

Este documento registra la aprobación de los campos conceptuales para la cuenta de usuario, el perfil personal y la identidad institucional de socio.

La aprobación define qué información se prevé gestionar y sus reglas de privacidad. No constituye un esquema SQL definitivo ni autoriza crear tablas, configurar Supabase o iniciar programación.

## 2. Cuenta de usuario — auth.users

La autenticación será gestionada por Supabase Auth. Se consideran necesarios, como mínimo, los siguientes datos:

- **ID:** identificador técnico único.
- **Email:** dirección utilizada para acceso y comunicaciones.
- **Contraseña:** gestionada de forma segura por Supabase Auth; no se almacenará en texto legible en las tablas de la aplicación.
- **Fecha de registro:** antigüedad de la cuenta.
- **Último acceso:** dato técnico de actividad y seguridad, sujeto a disponibilidad.
- **Estado de cuenta:** situación de la cuenta, incluyendo los estados que se concreten en el diseño detallado.

La cuenta podrá permanecer activa aunque la membresía de su titular caduque.

## 3. Perfil personal — profiles

Se aprueba la siguiente estructura conceptual:

- **user_id:** vinculación con la cuenta.
- **nombre:** nombre de la persona.
- **apellidos:** apellidos.
- **nombre_visible:** nombre mostrado en la comunidad.
- **fotografía:** imagen de perfil; deberá ser una fotografía real, conforme al criterio funcional aprobado.
- **localidad:** localidad de residencia.
- **provincia:** provincia.
- **país:** país.
- **biografía:** presentación personal.
- **fecha_nacimiento:** campo opcional y privado.
- **teléfono:** campo opcional y privado.
- **fecha_creación:** fecha de creación del perfil.
- **fecha_actualización:** fecha de la última modificación.

### 3.1 Privacidad y visibilidad

- La fecha de nacimiento será opcional y no se mostrará públicamente.
- El teléfono será opcional y privado.
- La localidad y la provincia podrán mostrarse únicamente si el usuario decide compartirlas.
- Los datos personales que no formen parte de la presentación pública permanecerán protegidos frente a otros usuarios.
- El usuario podrá modificar sus datos personales conforme a las reglas de validación y seguridad que se definan.

## 4. Identidad institucional de socio — members

Se aprueba la siguiente estructura conceptual:

- **id:** identificador técnico de la identidad de socio.
- **user_id:** vinculación con la cuenta correspondiente.
- **numero_socio:** número oficial, único, personal, permanente y no reutilizable.
- **fecha_alta_historica:** fecha de primera incorporación como socio.
- **estado:** situación administrativa de la identidad de socio, diferenciada de los periodos de membresía.
- **fecha_validacion:** fecha de validación administrativa.
- **validado_por:** administrador que autorizó el alta.
- **observaciones:** anotaciones administrativas privadas.
- **fecha_creación:** fecha de creación del registro.
- **fecha_actualización:** fecha de la última modificación.

El número oficial se asignará desde la aplicación al activarse la primera membresía, una vez completadas la validación administrativa y la confirmación fiable del pago.

El número identificará a la persona dentro de la historia institucional de la Peña. No cambiará por renovaciones ni por reingresos de la misma persona, una vez verificada su identidad. No podrá asignarse a otra persona.

La numeración de las tarjetas comerciales de caza de la web permanecerá completamente separada de esta identidad institucional.

## 5. Reglas de gestión aprobadas

1. Una cuenta podrá existir sin perfil completo y sin condición de socio.
2. Cada cuenta tendrá un único perfil personal.
3. Cada persona tendrá una única identidad institucional de socio.
4. El número oficial no podrá modificarse ni reutilizarse mediante operaciones ordinarias.
5. Los datos administrativos y privados no aparecerán en el perfil público.
6. La fotografía de perfil será una fotografía real.
7. El usuario podrá modificar sus datos personales, pero no su número oficial ni su estado institucional de socio.
8. Las correcciones administrativas de datos institucionales deberán quedar sujetas a control y trazabilidad.
9. Fecha de nacimiento y teléfono serán opcionales.
10. La visibilidad de localidad y provincia dependerá de la decisión expresa del usuario.

## 6. Alcance y límites de la aprobación

Quedan aprobados los campos conceptuales y criterios de privacidad descritos para cuentas, perfiles e identidad institucional de socio.

Quedan pendientes de definición técnica, entre otros aspectos:

- Tipos de datos y longitudes.
- Campos obligatorios y validaciones detalladas, salvo las decisiones expresas de este documento.
- Claves primarias y foráneas.
- Restricciones de unicidad y relaciones exactas.
- Estados completos y transiciones.
- Políticas RLS y permisos técnicos.
- Procedimientos de corrección, conservación y supresión de datos.

Esta aprobación no autoriza crear tablas, modificar Supabase, configurar servicios ni iniciar programación.

**Decisión:** APROBADA.  
**Resultado:** estructura conceptual de campos de cuenta, perfil e identidad de socio aceptada con las reglas de privacidad indicadas.
