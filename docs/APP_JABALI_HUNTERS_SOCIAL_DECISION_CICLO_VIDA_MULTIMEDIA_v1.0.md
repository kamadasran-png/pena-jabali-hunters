# APP JABALÍ HUNTERS SOCIAL
## Decisión APP 1.6.4 — Gestión y ciclo de vida de archivos multimedia
**Versión:** 1.0  
**Estado:** Aprobado  
**Ámbito:** Reglas funcionales de subida, procesamiento, moderación, eliminación y recuperación

### 1. Proceso de subida aprobado
El ciclo de subida contemplará:
1. Selección del archivo por el usuario.
2. Validación del tipo real de archivo, formato, tamaño, duración, integridad y demás límites aplicables.
3. Procesamiento, incluida la optimización de imágenes y generación de miniaturas aprobadas en APP 1.6.3.
4. Almacenamiento del archivo y registro de referencias y metadatos en la base de datos.
5. Publicación o disponibilidad únicamente después de completar las comprobaciones y aplicar los permisos correspondientes.

La extensión declarada por el archivo no será suficiente para validar su tipo.

### 2. Errores y cargas incompletas
- Los archivos defectuosos o formatos no permitidos serán rechazados.
- Las subidas interrumpidas podrán reintentarse.
- Los errores de procesamiento impedirán la publicación hasta que se resuelvan.
- Se registrarán los errores necesarios para diagnóstico y soporte.
- Se aplicarán controles frente a cargas abusivas y archivos duplicados cuando se concrete el diseño técnico.

### 3. Moderación
- Los archivos denunciados podrán pasar a revisión.
- Los moderadores podrán ocultar provisionalmente contenido dentro de sus atribuciones.
- Un archivo ocultado dejará de estar disponible para el público al que antes se mostraba, respetando las necesidades legítimas de revisión.
- Las actuaciones de moderación quedarán registradas con responsable, motivo y fecha, conforme al modelo de administración y auditoría aprobado en APP 1.5.
- Los archivos relacionados con una denuncia podrán conservarse temporalmente con acceso restringido para resolverla.

### 4. Eliminación por el usuario y periodo de recuperación
Se aprueba un periodo de recuperación de **30 días**:
- Al solicitar la eliminación, el archivo dejará de estar visible de inmediato.
- Pasará a un estado de eliminación pendiente o equivalente.
- Durante 30 días podrá recuperarse mediante el procedimiento autorizado.
- Transcurrido el periodo, se eliminará definitivamente, salvo obligación legítima de conservación, denuncia, investigación o incidencia documentada.
- La conservación excepcional deberá estar limitada, justificada y con acceso restringido.

### 5. Publicaciones y referencias compartidas
- Al eliminar una publicación, sus archivos dejarán de estar disponibles a través de ella.
- No se eliminará automáticamente un archivo que también esté asociado a un álbum u otro contenido.
- Antes de borrar el objeto físico se comprobará si existen otras referencias válidas.
- La eliminación de una referencia no deberá dejar expuesto el archivo por otra vía que ignore las reglas de privacidad.
- La política técnica de archivos compartidos y eliminación definitiva se concretará durante el diseño.

### 6. Cierre de cuenta
El cierre de cuenta iniciará un procedimiento específico para revisar publicaciones, mensajes, álbumes y archivos asociados.
Se determinará qué datos deben eliminarse o anonimizarse y cuáles, en su caso, deban conservarse por una obligación legítima. El procedimiento detallado y los plazos se definirán en el apartado de privacidad, conservación y supresión de datos.

### 7. Seguridad de archivos
Se aprueba:
- **Eliminar automáticamente metadatos EXIF sensibles**, incluidas coordenadas GPS, antes de publicar o poner el archivo a disposición de otros usuarios.
- **Analizar los archivos para detectar contenido malicioso antes de publicarlos.**
- Rechazar o mantener en cuarentena los archivos que no superen las comprobaciones.
- Restringir el acceso a originales y archivos en revisión según los permisos correspondientes.

El tratamiento de originales, derivados, cuarentena y herramientas concretas se decidirá técnicamente según el proveedor elegido.

### 8. Copias de seguridad y recuperación
Se reconoce la necesidad de un procedimiento de copia de seguridad y recuperación de archivos. Su alcance, frecuencia, retención, costes y pruebas de restauración quedan pendientes de diseño técnico y de la evaluación del proveedor.

### 9. Aspectos pendientes
Esta decisión no selecciona proveedor ni autoriza contratación, gastos, configuración o programación.
Quedan pendientes la implementación de estados y procesos, herramientas de análisis, gestión de cuarentena, tratamiento de originales, políticas de backup, borrado físico, excepciones de conservación y procedimiento completo de cierre de cuenta.

### 10. Aprobación y efecto
El usuario aprueba el modelo de gestión y ciclo de vida descrito, con:
1. Recuperación de archivos eliminados durante 30 días.
2. Eliminación automática de metadatos EXIF sensibles, incluidas coordenadas GPS.
3. Análisis de archivos para detectar contenido malicioso antes de su publicación.

La aprobación permite continuar el análisis de APP 1.6, pero no autoriza contratación, configuración de servicios ni programación.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia
