# APP JABALÍ HUNTERS SOCIAL
## Decisión APP 1.6.7 — Copias de seguridad y recuperación multimedia
**Versión:** 1.0  
**Estado:** Aprobado como política funcional y objetivos de recuperación  
**Ámbito:** Archivos multimedia y datos asociados

### 1. Objetivo
Establecer una política de respaldo y recuperación que proteja los archivos multimedia, sus referencias y los datos necesarios para reconstruir las relaciones y permisos de la aplicación.

Se distingue entre la durabilidad del almacenamiento principal y una copia de seguridad independiente. La primera no sustituye a la segunda.

### 2. Elementos que deben protegerse
La estrategia deberá contemplar:
- Fotografías y vídeos originales almacenados en R2.
- Versiones optimizadas y miniaturas, cuando no sea viable regenerarlas o resulte necesario conservarlas.
- Metadatos y referencias a los archivos.
- Relaciones con usuarios, publicaciones, álbumes y grupos.
- Datos de Supabase necesarios para recuperar permisos, estados y relaciones.

Las copias de la base de datos y de los objetos multimedia deberán coordinarse para evitar referencias huérfanas o restauraciones incoherentes.

### 3. Política aprobada
El usuario aprueba:
- **Frecuencia de copias:** diaria.
- **Conservación:** 30 días.
- **Destino:** almacenamiento independiente con credenciales separadas del almacenamiento principal.
- **RPO máximo:** 24 horas.
- **RTO máximo:** 48 horas.
- **Comprobaciones automáticas de integridad:** incluidas.
- **Pruebas de restauración:** trimestrales.

### 4. Interpretación de los objetivos
- **RPO de 24 horas:** objetivo máximo de pérdida de datos recientes ante una incidencia grave, medido desde el último punto de recuperación válido.
- **RTO de 48 horas:** objetivo de restablecimiento del servicio afectado dentro de ese plazo.

Estos valores son objetivos de diseño y no garantías del proveedor. Su viabilidad deberá verificarse con la infraestructura y mediante pruebas documentadas.

### 5. Recuperación y coherencia
La solución deberá permitir recuperar archivos y datos asociados sin exponer contenidos privados ni reactivar contenidos retirados.
Las restauraciones deberán respetar, en la medida técnicamente necesaria, las solicitudes de supresión, las decisiones de moderación y los cambios de permisos posteriores al punto de copia.
Se deberán detectar y gestionar referencias huérfanas, archivos ausentes y duplicados.

### 6. Independencia y seguridad
El destino de respaldo deberá ser independiente del almacenamiento principal y utilizar credenciales separadas.
Se estudiarán controles de acceso restringido, cifrado, protección frente a borrados o alteraciones, registro de operaciones y separación de privilegios.
La ubicación y el proveedor del respaldo quedan pendientes de evaluación.

### 7. Costes y aspectos pendientes
Esta decisión no selecciona un proveedor de respaldo ni determina su plan o coste. Quedan pendientes:
- Proveedor y ubicación de respaldo.
- Coste de almacenamiento, operaciones y transferencias.
- Cifrado y gestión de claves.
- Método de copia incremental o completa.
- Coordinación entre copias de R2 y Supabase.
- Automatización, alertas y evidencias de integridad.
- Procedimientos detallados y pruebas de restauración.

### 8. Límites de la aprobación
La aprobación no autoriza contratación, gastos, creación de cuentas, configuración de almacenamiento, claves, automatizaciones ni programación. La implementación requerirá diseño técnico, revisión presupuestaria y autorización expresa.

### 9. Aprobación y efecto
El usuario aprueba la política descrita en el apartado 3, con comprobaciones automáticas de integridad y pruebas trimestrales de restauración. Esta decisión permite continuar el diseño de APP 1.6, sin contratar ni configurar servicios.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia
