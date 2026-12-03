# APP JABALÍ HUNTERS SOCIAL
## Decisión APP 1.6.5 — Orientación de almacenamiento multimedia: Cloudflare R2 y Supabase
**Versión:** 1.0  
**Estado:** Aprobado como orientación arquitectónica preferente  
**Ámbito:** Almacenamiento multimedia de la primera versión

### 1. Decisión aprobada
Se aprueba la siguiente orientación arquitectónica:
- **Supabase** se mantiene como backend de la aplicación: base de datos, autenticación, gestión de usuarios y permisos.
- **Cloudflare R2** queda aprobado como alternativa preferente para el almacenamiento de archivos multimedia sociales.
- La elección se considera una preferencia arquitectónica para continuar el diseño, no una contratación ni una configuración definitiva de infraestructura.

### 2. Alcance previsto de R2
Se estudiará el uso de R2 para almacenar fotografías y vídeos sociales, álbumes, originales y versiones optimizadas, de acuerdo con los límites y reglas funcionales aprobados en APP 1.6.1 a APP 1.6.4.

### 3. Seguridad e integración obligatorias antes de la decisión definitiva
Antes de confirmar la arquitectura de producción deberá diseñarse y verificarse:
- Integración segura entre Supabase y R2.
- Autorización en servidor de cada acceso a archivos privados.
- Gestión de URLs temporales o firmadas y su caducidad.
- Protección de archivos privados frente a acceso mediante enlaces compartidos.
- Subida, validación, procesamiento y eliminación de archivos.
- Aplicación de los niveles de privacidad y permisos aprobados.
- Gestión de originales, derivados, miniaturas y metadatos.
- Copias de seguridad, recuperación, retención y eliminación.
- Costes de operaciones, almacenamiento, procesamiento y servicios auxiliares.

### 4. Presupuesto y escenarios de capacidad
Se mantienen como escenarios de planificación aprobados:
- Inicial: 50 GB de almacenamiento y 250 GB de tráfico mensual estimado.
- Intermedio: 150 GB de almacenamiento y 750 GB de tráfico mensual estimado.
- Crecimiento: 500 GB de almacenamiento y 2.500 GB de tráfico mensual estimado.

La hipótesis de tráfico equivale a cinco veces el almacenamiento ocupado. Es una hipótesis de planificación, no una previsión garantizada ni un límite operativo.

Los cálculos económicos anteriores son estimaciones comparativas basadas en tarifas consultadas y no constituyen una oferta vinculante. Deberán actualizarse antes de cualquier contratación.

### 5. Límites de la aprobación
Esta decisión:
- No autoriza contratar R2 ni ningún plan de pago.
- No autoriza configurar cuentas, buckets, claves, DNS, políticas o servicios.
- No autoriza iniciar programación o modificar la web comercial.
- No convierte en definitiva la arquitectura de producción: quedan pendientes la validación técnica, seguridad, costes completos y procedimiento de recuperación.
- No modifica la separación entre la web comercial y Jabalí Hunters Social.

### 6. Próximos trabajos
El siguiente apartado deberá analizar la arquitectura de integración y seguridad entre Supabase y R2, incluyendo el flujo de subida y descarga privada, las URLs firmadas, permisos, procesamiento y eliminación. La propuesta resultante requerirá aprobación antes de documentar una decisión definitiva o implementar cualquier elemento.

### 7. Aprobación y efecto
El usuario aprueba Supabase como backend y Cloudflare R2 como alternativa preferente para el almacenamiento multimedia, con los límites expresados en este documento. La aprobación es arquitectónica y orientativa; no autoriza contratación, gastos, configuración ni programación.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia
