# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE ARQUITECTURA DE DATOS POR MÓDULOS

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Apartado:** Paso 4 — Arquitectura de datos y límites entre módulos  
**Versión:** 1.0  
**Estado:** APROBADA

## 1. Decisión aprobada

Se aprueba una estructura lógica de ocho módulos funcionales para organizar los datos de Jabalí Hunters Social dentro de una única base de datos PostgreSQL en Supabase.

La separación es funcional y de responsabilidades. No implica crear ocho bases de datos independientes.

## 2. Módulos funcionales

### 2.1 Identidad y perfiles
Gestiona cuentas, perfiles, privacidad y preferencias.

### 2.2 Socios
Gestiona solicitudes, identidad de socio, número permanente e historial de periodos de membresía.

### 2.3 Pagos
Gestiona operaciones de pago, identificadores de Stripe, resultados y reembolsos. Un pago confirmado no equivale por sí solo a una membresía activa; la activación seguirá el proceso de backend aprobado.

### 2.4 Comunidad
Gestiona publicaciones, comentarios y reacciones.

### 2.5 Relaciones
Gestiona seguimientos, solicitudes de seguimiento y pertenencia a grupos.

### 2.6 Comunicación
Gestiona conversaciones individuales, participantes, mensajes y notificaciones. Los mensajes privados tendrán controles de acceso propios.

### 2.7 Multimedia
Gestiona metadatos, álbumes, privacidad y referencias a los archivos almacenados en R2. Los binarios no se almacenarán dentro de las publicaciones ni en PostgreSQL como contenido ordinario.

### 2.8 Administración y auditoría
Gestiona roles, moderación, registros de auditoría y actuaciones administrativas.

## 3. Reglas de separación

- Una cuenta puede existir sin membresía.
- La caducidad de una membresía no elimina la cuenta ni su contenido.
- Los pagos mantienen registros propios y separados de los periodos de membresía.
- Las publicaciones referencian archivos multimedia; los binarios permanecen en R2.
- La mensajería es independiente del muro social y dispone de controles de acceso específicos.
- Las actuaciones administrativas relevantes quedan sujetas a trazabilidad.

## 4. Relaciones conceptuales principales

- Una cuenta tiene un perfil.
- Una cuenta puede tener una identidad de socio.
- Una identidad de socio puede acumular distintos periodos de membresía.
- Los pagos se relacionan con las operaciones y periodos correspondientes cuando proceda.
- Una cuenta puede crear publicaciones y álbumes.
- Las publicaciones pueden incorporar referencias multimedia.
- Las cuentas pueden seguir a otras cuentas y pertenecer a grupos.
- Las conversaciones individuales relacionan participantes y contienen mensajes.
- Las actuaciones administrativas se vinculan con sus responsables y objetos afectados.

## 5. Alcance y límites

Esta decisión establece únicamente la organización lógica de los datos. No define todavía nombres definitivos de tablas, claves, índices, tipos de datos, restricciones, SQL, esquemas, políticas RLS detalladas ni migraciones.

Tampoco autoriza programación, configuración de Supabase, creación de tablas o servicios, despliegues ni contratación.
