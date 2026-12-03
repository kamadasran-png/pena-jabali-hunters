# JABALÍ HUNTERS SOCIAL — DISEÑO TÉCNICO DE PROFILES

**Fase:** 2 — Diseño técnico detallado y preparación de implementación  
**Apartado:** APP 2.1.2.1 — Identidad, perfiles y socios: tabla `profiles`  
**Versión:** 1.0  
**Estado:** APROBADO POR EL USUARIO  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama:** `main`

## 1. Objeto y alcance

Este documento convierte en diseño técnico detallado la estructura conceptual aprobada para el perfil personal de cada usuario.

Se limita a la entidad `profiles`. No define todavía la tabla `members`, el diseño completo de Supabase Auth, las políticas RLS definitivas ni la relación física definitiva con `media`.

La aprobación de este documento no autoriza crear tablas, ejecutar SQL, configurar Supabase, programar, desplegar ni contratar servicios.

## 2. Principios aprobados

1. Supabase Auth gestiona las credenciales y la autenticación; la aplicación no duplica contraseñas ni almacena el correo como dato de perfil.
2. El identificador de perfil se vincula directamente con `auth.users.id`.
3. Una cuenta puede existir sin ser socio y sin tener todavía un perfil completado.
4. Cada cuenta tendrá como máximo un perfil personal.
5. El perfil podrá ser público o privado.
6. La fotografía de perfil será una fotografía real y se almacenará conforme al diseño multimedia aprobado.
7. Fecha de nacimiento y teléfono son opcionales y privados.
8. Localidad, provincia y país tendrán controles de visibilidad independientes.
9. El nombre visible podrá ser distinto del nombre y apellidos reales.
10. La eliminación de cuentas no provocará un borrado en cascada no controlado del perfil ni de sus datos asociados.

## 3. Tabla propuesta

Nombre: `public.profiles`.

| Campo | Tipo PostgreSQL | Nulabilidad | Valor predeterminado / regla |
|---|---|---|---|
| `user_id` | `UUID` | NOT NULL | PK y FK a `auth.users(id)` |
| `nombre` | `VARCHAR(80)` | NOT NULL | Nombre personal |
| `apellidos` | `VARCHAR(120)` | NOT NULL | Apellidos |
| `nombre_visible` | `VARCHAR(60)` | NOT NULL | Nombre mostrado en la comunidad; distinto del nombre real si el usuario así lo decide |
| `biografia` | `VARCHAR(500)` | NULL | Presentación personal |
| `localidad` | `VARCHAR(100)` | NULL | Localidad de residencia |
| `provincia` | `VARCHAR(100)` | NULL | Provincia |
| `pais` | `CHAR(2)` | NULL | Código ISO 3166-1 alfa-2 |
| `fecha_nacimiento` | `DATE` | NULL | Dato privado |
| `telefono` | `VARCHAR(20)` | NULL | Dato privado; formato normalizado pendiente de concretar |
| `privacidad_perfil` | `VARCHAR(10)` | NOT NULL | CHECK: `publico` o `privado`; valor inicial `privado` |
| `mostrar_localidad` | `BOOLEAN` | NOT NULL | DEFAULT `FALSE` |
| `mostrar_provincia` | `BOOLEAN` | NOT NULL | DEFAULT `FALSE` |
| `mostrar_pais` | `BOOLEAN` | NOT NULL | DEFAULT `FALSE` |
| `avatar_media_id` | `UUID` | NULL | Referencia futura a `media.id`; no almacena la imagen ni una URL |
| `created_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()` |
| `updated_at` | `TIMESTAMPTZ` | NOT NULL | DEFAULT `now()`; actualización controlada por backend o trigger |

Las longitudes son límites técnicos iniciales aprobados para este diseño. Podrán revisarse antes de la migración SQL si las pruebas de implementación revelan una necesidad justificada.

## 4. Claves y relaciones

### 4.1 Clave primaria

`user_id` será la clave primaria de `profiles`. De este modo, la base de datos impide que una misma cuenta tenga más de un perfil.

### 4.2 Clave foránea

`profiles.user_id` referenciará `auth.users(id)`.

La política de borrado no será `ON DELETE CASCADE` por defecto. La acción concreta ante una baja de cuenta queda subordinada al procedimiento de conservación, supresión y anonimización que se defina para la aplicación.

### 4.3 Relación con multimedia

`avatar_media_id` será una referencia nullable a `media.id`. La clave foránea se incorporará cuando se diseñe y apruebe la estructura física de `media`.

La imagen binaria residirá en almacenamiento privado R2. La tabla de perfil conservará únicamente el identificador de la entidad multimedia. No se persistirán URLs firmadas temporales como direcciones permanentes.

## 5. Restricciones y validaciones

1. `privacidad_perfil` solo admitirá los valores `publico` y `privado`.
2. `pais`, cuando exista, deberá respetar el formato de dos letras del estándar ISO 3166-1 alfa-2. La validación contra el catálogo oficial requerirá una lista de referencia o validación de backend; el formato por sí solo no garantiza que el código exista.
3. Los campos de texto se recortarán y normalizarán en los límites definidos por la aplicación.
4. `nombre_visible` no podrá quedar vacío ni contener únicamente espacios.
5. `mostrar_localidad`, `mostrar_provincia` y `mostrar_pais` serán falsos por defecto.
6. La fecha de nacimiento, si se informa, no podrá ser una fecha futura. Las reglas adicionales de edad mínima o elegibilidad se definirán en el flujo de registro, no se presuponen aquí.
7. El teléfono se validará y normalizará en backend. No se utilizará como identificador único.
8. Los cambios de `updated_at` se realizarán de forma consistente en el servidor.
9. No se permitirá que el cliente modifique directamente identificadores técnicos o campos gestionados por el sistema.

## 6. Reglas de visibilidad y privacidad

### 6.1 Presentación pública

La información que podrá formar parte de la presentación pública será:
- `nombre_visible`;
- `biografia`;
- fotografía de perfil, conforme a la privacidad del perfil;
- localidad, provincia y país únicamente cuando cada control correspondiente esté activado.

### 6.2 Información privada

`nombre`, `apellidos`, `fecha_nacimiento` y `telefono` no se expondrán en la presentación pública del perfil.

Los datos privados solo estarán disponibles para el propio titular y para procesos administrativos o de seguridad expresamente autorizados, con acceso limitado y trazable cuando corresponda.

### 6.3 Protección a nivel de base de datos

Las políticas RLS controlan el acceso a filas, pero no deben confundirse con una protección automática de columnas. Antes de exponer perfiles mediante la API de Supabase habrá que definir una superficie de lectura segura: por ejemplo, una vista o función que publique únicamente los campos autorizados, junto con privilegios y políticas adecuados.

No se considera aceptable permitir una consulta general que entregue teléfonos, fechas de nacimiento o nombres legales a cualquier usuario que pueda leer un perfil público.

La solución concreta (vista, función, separación física de datos privados o combinación de controles) se resolverá en el diseño detallado de seguridad y RLS, antes de implementar acceso público.

### 6.4 Perfil privado

Cuando `privacidad_perfil = 'privado'`, el contenido del perfil no se mostrará a usuarios no autorizados. Se aplicarán las reglas de seguimiento y aceptación aprobadas en el modelo funcional.

La privacidad del perfil prevalecerá sobre la visibilidad individual de la ubicación. Activar un control de ubicación no convertirá en público un perfil privado.

## 7. Índices

Índices iniciales:

- La clave primaria sobre `user_id` proporciona el índice único necesario para localizar el perfil de una cuenta.

No se proponen índices adicionales en esta fase. En particular, no se indexarán teléfono ni fecha de nacimiento sin una necesidad funcional y una evaluación de privacidad. Los índices para búsquedas de nombres visibles o filtros geográficos se decidirán a partir de consultas reales y pruebas de rendimiento.

## 8. Creación y completitud del perfil

La cuenta de Supabase Auth podrá existir antes de que el usuario complete su perfil.

Para mantener los campos personales principales como obligatorios, el registro de `profiles` se creará cuando estén disponibles `nombre`, `apellidos` y `nombre_visible`. La experiencia de incorporación podrá mantener al usuario en estado de perfil pendiente mientras completa esos datos; no se le considerará socio por ese hecho.

La definición del estado técnico de incorporación y de los mecanismos de recuperación de un perfil incompleto queda pendiente del diseño de autenticación y flujos de usuario.

## 9. Eliminación, conservación y auditoría

- No se aplicará un borrado en cascada automático desde `auth.users`.
- La baja de una cuenta deberá pasar por un procedimiento controlado.
- Antes de eliminar o anonimizar datos se comprobarán obligaciones legales, pagos, identidad histórica de socio, contenidos, referencias multimedia y registros de auditoría.
- Las modificaciones de datos personales seguirán las reglas de autorización y trazabilidad que se concreten en el módulo de seguridad.
- Los plazos concretos de conservación y el procedimiento de supresión/anonimización siguen pendientes.

## 10. Cuestiones expresamente pendientes

1. Diseño final de RLS y superficie segura de lectura pública.
2. Decidir si los datos privados se mantienen en esta tabla con una capa de acceso segura o se separan físicamente en una tabla 1:1.
3. Relación física con `media` y reglas para cambiar o retirar el avatar.
4. Validación y catálogo de países.
5. Normalización y validación del teléfono.
6. Flujo técnico de perfil pendiente o incompleto.
7. Política de conservación, supresión y anonimización.
8. Índices adicionales basados en necesidades de consulta verificadas.

## 11. Criterio de cierre

El diseño técnico inicial de `profiles` queda aprobado en cuanto a campos, tipos, nulabilidad, claves, restricciones iniciales, privacidad, índices mínimos y tratamiento de eliminación.

Las cuestiones expresamente pendientes deberán resolverse en los apartados técnicos correspondientes antes de crear la tabla o exponer datos mediante la API.

**Resultado:** APP 2.1.2.1 — DISEÑO DE `profiles`: APROBADO Y DOCUMENTADO.  
**Límite:** no se han creado tablas ni ejecutado SQL; no se ha configurado Supabase ni iniciado programación.
