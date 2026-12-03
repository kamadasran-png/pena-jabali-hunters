# APP JABALÍ HUNTERS SOCIAL
## Decisión APP 1.6.1 — Alcance del almacenamiento multimedia
**Versión:** 1.0  
**Estado:** Aprobado  
**Ámbito:** Primera versión de la aplicación

### 1. Objetivo
Delimitar las clases de contenido multimedia que podrá gestionar el almacenamiento de la primera versión de Jabalí Hunters Social, sin seleccionar todavía proveedor, contratar servicios ni iniciar configuraciones o programación.

### 2. Alcance aprobado
La primera versión contemplará:
- Fotografías de perfil de los usuarios.
- Fotografías incorporadas a publicaciones sociales.
- Vídeos sociales cortos compartidos por usuarios.
- Álbumes personales que agrupen fotografías y vídeos.

### 3. Fuera del alcance inicial
Los vídeos editoriales de larga duración de JH TV quedan fuera del almacenamiento multimedia social inicial. Se prevé estudiar su alojamiento mediante una plataforma externa independiente. El proveedor queda pendiente de evaluación y decisión.

### 4. Criterios de separación
- Las imágenes editoriales de grupos, blog, destacados y comunicaciones oficiales deberán contemplarse en el diseño técnico del sistema, pero esta aprobación de alcance no determina todavía su solución de almacenamiento ni sus permisos concretos.
- El almacenamiento multimedia no guardará archivos binarios dentro de la base de datos. La entidad conceptual `media` conservará referencias y metadatos, conforme al modelo conceptual aprobado en APP 1.5.
- Los contenidos sociales y los archivos comerciales de la web seguirán separados.
- La web comercial existente no se modifica por esta decisión.

### 5. Aspectos todavía pendientes
Esta decisión no selecciona ni autoriza:
- Supabase Storage, Cloudflare R2 u otro proveedor.
- Planes, cuotas, contratación o gastos.
- Región de almacenamiento o configuración de infraestructura.
- Límites de tamaño, duración, formatos, resolución o cantidad de archivos.
- Políticas definitivas de acceso público/privado, URLs firmadas y permisos.
- Compresión, miniaturas, validación, moderación, conservación o eliminación técnica.
- Configuración de Supabase, Cloudflare, DNS o aplicación.

Estos asuntos se analizarán en los siguientes apartados de APP 1.6 y requerirán las decisiones y aprobaciones correspondientes.

### 6. Aprobación y efecto
El usuario aprueba el alcance funcional descrito en el apartado 2 y la exclusión de JH TV indicada en el apartado 3. La aprobación permite continuar el análisis de necesidades y alternativas técnicas; no constituye autorización para contratar, configurar ni programar.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia  
