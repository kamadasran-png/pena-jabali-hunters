# APP JABALÍ HUNTERS SOCIAL
## Cierre de fase APP 1.6 — Almacenamiento multimedia
**Versión:** 1.0  
**Estado:** Aprobado y cerrado funcionalmente  
**Repositorio:** kamadasran-png/pena-jabali-hunters  
**Rama:** main

### 1. Objeto del cierre
Se declara cerrada funcionalmente la fase APP 1.6 — Almacenamiento multimedia, tras la aprobación de sus siete apartados y la auditoría documental de coherencia.

Este cierre consolida las decisiones funcionales y orientaciones arquitectónicas aprobadas. No equivale a una especificación técnica ejecutable ni autoriza contratación, configuración o programación.

### 2. Documentos de decisión que integran la fase
1. `APP_JABALI_HUNTERS_SOCIAL_DECISION_ALCANCE_ALMACENAMIENTO_MULTIMEDIA_v1.0.md` — alcance de archivos y exclusión inicial de vídeos largos de JH TV.
2. `APP_JABALI_HUNTERS_SOCIAL_DECISION_PRIVACIDAD_ACCESO_MULTIMEDIA_v1.0.md` — niveles de privacidad y reglas de acceso.
3. `APP_JABALI_HUNTERS_SOCIAL_DECISION_LIMITES_FORMATOS_MULTIMEDIA_v1.0.md` — límites y optimización multimedia.
4. `APP_JABALI_HUNTERS_SOCIAL_DECISION_CICLO_VIDA_MULTIMEDIA_v1.0.md` — subida, validación, moderación, eliminación y recuperación.
5. `APP_JABALI_HUNTERS_SOCIAL_DECISION_ALMACENAMIENTO_R2_SUPABASE_v1.0.md` — Supabase como backend y Cloudflare R2 como alternativa preferente de almacenamiento.
6. `APP_JABALI_HUNTERS_SOCIAL_DECISION_INTEGRACION_SEGURA_SUPABASE_R2_v1.0.md` — principios funcionales de integración segura.
7. `APP_JABALI_HUNTERS_SOCIAL_DECISION_COPIAS_SEGURIDAD_RECUPERACION_v1.0.md` — política funcional de respaldo y objetivos de recuperación.

### 3. Decisiones funcionales consolidadas

#### 3.1 Alcance
La primera versión contempla fotografías de perfil, fotografías sociales, vídeos sociales cortos y álbumes personales. Los vídeos editoriales largos de JH TV quedan fuera del almacenamiento social inicial y se estudiarán mediante una plataforma externa independiente.

#### 3.2 Privacidad y acceso
Se aprueban cinco niveles: público, usuarios registrados, seguidores autorizados, grupo y privado. Los archivos deben respetar la privacidad del perfil, publicación, álbum o grupo. El acceso se comprobará en servidor y los accesos administrativos excepcionales deberán estar justificados y registrados.

#### 3.3 Límites aprobados expresamente
- Fotografías: máximo general de 15 MB.
- Vídeos: duración máxima de 90 segundos.
- Fotografías por publicación: máximo 10.
- Archivos por álbum: máximo 100.
- Optimización automática de imágenes y generación de miniaturas: aprobadas.

#### 3.4 Ciclo de vida y seguridad
Se aprueban la validación antes de publicar, la cuarentena, el análisis de archivos maliciosos, la eliminación automática de metadatos EXIF sensibles incluidas coordenadas GPS, la ocultación por moderación y un periodo de recuperación de archivos eliminados de 30 días, sujeto a excepciones legítimas documentadas.

#### 3.5 Orientación arquitectónica
- Supabase se mantiene como backend, identidad, base de datos y autoridad de permisos.
- Cloudflare R2 es la alternativa preferente para almacenamiento multimedia, todavía pendiente de validación técnica y económica final.
- Los objetos R2 serán privados, incluso los asociados a publicaciones públicas.
- La subida utilizará autorizaciones temporales.
- El acceso se concederá mediante URLs firmadas de corta duración, después de comprobar permisos en Supabase.
- Las credenciales y operaciones privilegiadas permanecerán en backend, nunca en el frontend público.

#### 3.6 Capacidad y tráfico de planificación
Se aprueban estos escenarios:
- Inicial: 50 GB almacenados y 250 GB de tráfico mensual estimado.
- Intermedio: 150 GB almacenados y 750 GB de tráfico mensual estimado.
- Crecimiento: 500 GB almacenados y 2.500 GB de tráfico mensual estimado.

La hipótesis es tráfico mensual equivalente a cinco veces el almacenamiento ocupado. Es una referencia de planificación, no una previsión garantizada ni un límite operativo.

#### 3.7 Copias y recuperación
Se aprueba:
- Copia diaria.
- Conservación durante 30 días.
- Destino independiente con credenciales separadas.
- RPO máximo objetivo de 24 horas.
- RTO máximo objetivo de 48 horas.
- Comprobaciones automáticas de integridad.
- Pruebas trimestrales de restauración.

Estos son objetivos de diseño, no garantías del proveedor.

### 4. Observaciones y cuestiones pendientes
La auditoría de cierre confirma que no existe contradicción que impida cerrar funcionalmente la fase. Se mantienen expresamente pendientes para diseño técnico posterior:

1. **Fotografías de perfil:** se aplicará como criterio funcional el límite general aprobado de 15 MB; no se crea una excepción de 10 MB.
2. **Vídeos por publicación:** la propuesta de un vídeo por publicación no fue aprobada expresamente y queda pendiente.
3. **Formatos y parámetros técnicos:** JPG, PNG, WebP, MP4, H.264, resoluciones, tamaño máximo de vídeo de 150 MB y demás parámetros no confirmados quedan sujetos a validación técnica y aprobación específica.
4. **Archivos asociados a varios contenidos:** deberá definirse una regla inequívoca de precedencia de permisos para evitar que una asociación pública eluda una restricción privada.
5. **Copias de seguridad:** proveedor, ubicación, costes, cifrado, método y coordinación de restauración entre R2 y Supabase quedan pendientes.
6. **Contenido editorial:** imágenes de blog, grupos oficiales y destacados requieren definición específica de almacenamiento y permisos; no se incorporan automáticamente al alcance social de R2.

También quedan pendientes los detalles de buckets y prefijos, políticas RLS, Edge Functions, duración exacta de URLs firmadas, caché y revocación, análisis antimalware, procesamiento multimedia, automatización, alertas y procedimiento de supresión y restauración.

### 5. Límites y autorizaciones
El cierre de APP 1.6:
- No autoriza contratar Cloudflare R2, Supabase ni un proveedor de respaldo.
- No autoriza planes de pago, gastos ni compromisos económicos.
- No autoriza crear cuentas, buckets, claves, funciones, políticas o automatizaciones.
- No autoriza configurar DNS, dominios o infraestructura.
- No autoriza iniciar programación ni modificar la web comercial existente.
- No modifica la separación entre la web comercial y Jabalí Hunters Social.

Cualquier implementación requerirá especificación técnica, revisión de seguridad y presupuesto, decisión conjunta y autorización expresa.

### 6. Siguiente fase
La siguiente etapa propuesta es el diseño técnico detallado del almacenamiento multimedia y su integración segura. Deberá resolver los pendientes de esta auditoría y producir una especificación revisable antes de cualquier configuración o desarrollo.

### 7. Aprobación y cierre
El usuario aprueba el cierre funcional de APP 1.6 con las observaciones, reservas y límites indicados en este documento.

**Resultado:** APP 1.6 queda cerrada funcionalmente. La investigación y definición técnica posterior continúa abierta; no se declara implementada ni desplegada ninguna infraestructura.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia
