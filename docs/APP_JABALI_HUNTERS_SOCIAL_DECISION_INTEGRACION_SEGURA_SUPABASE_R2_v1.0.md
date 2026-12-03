# APP JABALÍ HUNTERS SOCIAL
## Decisión APP 1.6.6 — Integración segura entre Supabase y Cloudflare R2
**Versión:** 1.0  
**Estado:** Aprobado como arquitectura funcional  
**Ámbito:** Subida, autorización, acceso y almacenamiento de archivos multimedia

### 1. Principio de arquitectura
Se aprueba la separación de responsabilidades:
- **Supabase** será la autoridad de identidad, permisos y autorización de acceso.
- **Cloudflare R2** almacenará los archivos multimedia.
- R2 no decidirá por sí solo qué usuario tiene derecho a consultar un archivo; cada acceso deberá autorizarse mediante el backend.

### 2. Subida de archivos
Se aprueba el siguiente flujo funcional:
1. El usuario selecciona una fotografía o vídeo.
2. El backend verifica identidad, permisos y límites aplicables.
3. Una función segura genera una autorización temporal de subida.
4. El cliente transmite el archivo directamente a R2 mediante dicha autorización.
5. El sistema valida el archivo, elimina metadatos EXIF sensibles y realiza los análisis de seguridad aprobados.
6. Se generan versiones optimizadas y miniaturas según APP 1.6.3.
7. Supabase registra el archivo como disponible únicamente cuando se hayan completado satisfactoriamente las comprobaciones y el procesamiento requerido.

Los archivos no deberán atravesar innecesariamente el servidor de la aplicación cuando puedan transferirse de forma segura directamente a R2.

### 3. Visualización y acceso privado
Se aprueba el siguiente flujo:
- El usuario solicita consultar un archivo.
- Supabase comprueba identidad y permisos de acuerdo con la privacidad del perfil, publicación, álbum o grupo.
- Si está autorizado, el backend facilita una URL firmada y temporal de R2.
- Si no está autorizado, no se facilita el enlace.
- La duración de las URLs será limitada y se definirá técnicamente.
- Las solicitudes posteriores volverán a comprobar los permisos.

Se reconoce que una URL firmada puede compartirse mientras siga vigente; por ello deberá tener una duración corta y no sustituirá la comprobación de autorización del backend.

### 4. Almacenamiento privado
Se aprueba como principio que **todos los archivos multimedia sociales se almacenen en R2 como objetos privados**, incluidos los asociados a publicaciones públicas. La aplicación podrá autorizar su visualización pública sin convertir el objeto original en un archivo públicamente accesible en R2.

No se publicarán enlaces permanentes directos a objetos privados ni se expondrán rutas internas del almacenamiento.

### 5. Estados y organización funcional
Se aprueba contemplar estados o áreas diferenciadas para:
- Cuarentena: archivos recién subidos pendientes de comprobación.
- Procesamiento: archivos en validación, optimización o generación de miniaturas.
- Almacenamiento privado: originales y archivos protegidos.
- Versiones optimizadas: derivados preparados para visualización.
- Eliminación pendiente: archivos sujetos al periodo de recuperación aprobado en APP 1.6.4.

La organización física definitiva, buckets, prefijos y reglas de ciclo de vida se concretarán durante el diseño técnico.

### 6. Responsabilidades técnicas previstas
- Identidad: Supabase Auth.
- Autorización y políticas de acceso: backend Supabase y RLS donde corresponda.
- Autorización de subida y generación de URLs firmadas: funciones seguras del backend.
- Almacenamiento de objetos: Cloudflare R2.
- Validación, análisis de archivos y procesamiento: servicios y mecanismos pendientes de selección.
- Referencias y metadatos: PostgreSQL en Supabase.
- Credenciales y operaciones privilegiadas de R2: exclusivamente en el entorno seguro del backend; nunca en el código público de React ni en el repositorio.

### 7. Seis principios aprobados
El usuario aprueba expresamente:
1. Todos los archivos multimedia sociales estarán en almacenamiento privado, también los asociados a publicaciones públicas.
2. Supabase será la autoridad que conceda o deniegue cada acceso.
3. Las subidas se realizarán mediante autorizaciones temporales.
4. Las descargas se realizarán mediante URLs firmadas de corta duración.
5. Los archivos permanecerán en cuarentena hasta superar validación y procesamiento.
6. Las credenciales y operaciones privilegiadas de R2 permanecerán exclusivamente en el backend.

### 8. Aspectos pendientes
Esta aprobación no define todavía:
- Duración exacta de URLs firmadas.
- Diseño de buckets, prefijos y políticas R2.
- Implementación concreta de RLS y Edge Functions.
- Servicio de análisis antimalware y procesamiento multimedia.
- Gestión de caché, revocación, registros y límites operativos.
- Copias de seguridad y recuperación.
- Configuración de cuentas, claves o infraestructura.

### 9. Límites de la aprobación
La aprobación es funcional y arquitectónica. No autoriza contratar servicios, generar gastos, crear buckets, claves, funciones, cuentas ni modificar DNS, repositorios o la web comercial. La implementación requerirá diseño técnico, revisión y autorización expresa posterior.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia
