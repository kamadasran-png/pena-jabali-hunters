# JABALÍ HUNTERS SOCIAL
## Auditoría documental integral — APP 1.7.1

**Versión:** 1.0  
**Proyecto:** Peña Jabalí Hunters — Web y Aplicación  
**Repositorio:** `kamadasran-png/pena-jabali-hunters`  
**Rama revisada:** `main`  
**Estado:** Conclusiones aprobadas por el titular del proyecto  
**Alcance:** Auditoría documental y comprobación del estado del repositorio. No constituye autorización de implementación.

---

## 1. Objeto

Este documento registra la auditoría integral de las decisiones y documentos aprobados durante APP 1.1 a APP 1.6, como paso previo a la consolidación de la arquitectura técnica.

La auditoría comprueba la coherencia general de las decisiones, identifica el estado visible del repositorio y registra los asuntos que deben resolverse antes de iniciar la programación.

No sustituye los documentos de decisión originales ni modifica las decisiones aprobadas.

## 2. Documentación principal revisada

Se han recuperado y revisado, entre otros, los siguientes documentos:

- `APP_JABALI_HUNTERS_SOCIAL_ARQUITECTURA_FUNCIONAL_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_ARQUITECTURA_TECNICA_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_RELACION_WEB_APP_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DECISION_DOMINIO_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_ALOJAMIENTO_FRONTEND_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_ESTRATEGIA_DESPLIEGUE_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_SEGURIDAD_RECUPERACION_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_DNS_HTTPS_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_RECONCILIACION_MODELO_CONCEPTUAL_v1.0.md`
- `APP_JABALI_HUNTERS_SOCIAL_CIERRE_FASE_1_5_v1.0.md`
- Los siete documentos de decisión de almacenamiento multimedia APP 1.6.
- `APP_JABALI_HUNTERS_SOCIAL_CIERRE_FASE_1_6_v1.0.md`

La revisión se ha centrado en las decisiones aprobadas y en las reservas expresamente documentadas. No se considera que la enumeración anterior sustituya el inventario completo de cada subapartado.

## 3. Resultado de coherencia

La auditoría no detecta contradicciones de base que impidan consolidar la arquitectura técnica.

Se mantienen como decisiones vigentes:

1. La aplicación social es complementaria a la web comercial y no la sustituye.
2. La web comercial continúa en `web/`, con su publicación actual mediante GitHub Pages.
3. El código futuro de la aplicación se ubicará en `app/`.
4. La arquitectura base utiliza React, TypeScript y Vite.
5. Supabase es la plataforma backend aprobada para base de datos, autenticación, permisos, tiempo real y funciones de servidor.
6. Stripe gestionará los pagos de membresía social, separados de los pagos comerciales de la web.
7. El dominio previsto de la aplicación es `app.cazadordejabalies.com`.
8. Cloudflare Pages, en modalidad gratuita, es el alojamiento previsto del frontend.
9. IONOS mantiene la autoridad DNS del dominio; el cambio futuro se limitará al subdominio de la aplicación.
10. Cloudflare R2 es la alternativa preferente aprobada para los archivos multimedia sociales, pendiente de validación técnica y económica final.
11. Los objetos multimedia serán privados y el acceso se autorizará desde el backend conforme a los permisos establecidos.
12. Las copias de seguridad tendrán como objetivos funcionales copia diaria, retención de 30 días, RPO de 24 horas y RTO de 48 horas.
13. La cuota social es de 19,90 euros por doce meses, con renovación manual y sin cargos automáticos.
14. La cuenta gratuita se conserva si caduca la membresía; el número histórico de socio no se reasigna.
15. Las decisiones conceptuales de datos, identidad, roles y permisos de APP 1.5 continúan sujetas al diseño técnico detallado.

## 4. Estado comprobado del repositorio

En la comprobación de la rama `main`:

- La carpeta `app/` contiene únicamente `.gitkeep`; no existe todavía una aplicación ejecutable.
- La única rama devuelta por la consulta de ramas es `main`.
- La rama `main` figura sin protección configurada.
- En `.github/workflows/` se encuentra `pages.yml`, correspondiente al flujo de publicación de la web comercial.
- No se ha encontrado evidencia en esta comprobación de que exista un proyecto de Cloudflare Pages, un proyecto Supabase o un bucket R2 configurados.

La ausencia de esos elementos en el repositorio no permite afirmar por sí sola el estado de cuentas externas. Se mantiene como criterio que no se ha autorizado ni documentado aquí ninguna configuración de infraestructura.

## 5. Incidencias y asuntos pendientes

### 5.1 Control documental

El documento `docs/CONTROL_PROYECTO.md` presenta una fecha de sincronización anterior a los cierres recientes de APP 1.5 y APP 1.6. Será necesario reconciliarlo con el estado actual del proyecto en una actuación documental separada y expresamente autorizada.

### 5.2 Seguridad y permisos

Quedan pendientes de especificación técnica:

- Matriz granular de permisos y políticas RLS.
- Reglas de autorización de acceso a objetos multimedia R2.
- Protección de operaciones administrativas y MFA.
- Sustitución y recuperación del administrador principal.
- Acceso excepcional a contenido privado, con justificación y auditoría.
- Integridad, retención y protección de registros de auditoría.

### 5.3 Infraestructura y proveedores

Quedan por decidir o validar antes de configurar:

- Región y configuración del proyecto Supabase.
- Proyecto y parámetros de Cloudflare Pages.
- Buckets, prefijos, credenciales y políticas de R2.
- Proveedor, ubicación, cifrado, coste y procedimiento de copias independientes.
- Servicio de correo transaccional.
- Plataforma externa de vídeo para JH TV.
- Costes efectivos y límites de los servicios elegidos.

### 5.4 Multimedia

Se mantienen pendientes:

- Formatos y parámetros técnicos definitivos de imagen y vídeo.
- Tamaño máximo de vídeo.
- Número de vídeos por publicación.
- Duración de URLs firmadas, caché y revocación.
- Tratamiento seguro de archivos asociados a varios contenidos con distintos niveles de privacidad.
- Almacenamiento y permisos de imágenes editoriales de blog, grupos oficiales y destacados.
- Procesamiento, miniaturas, análisis antimalware, alertas y recuperación.

La regla técnica deberá impedir que una asociación pública permita eludir una restricción privada. La eliminación lógica, la purga de copias y las restauraciones deberán coordinarse para evitar que un archivo eliminado vuelva a quedar accesible después de una recuperación.

### 5.5 Datos y pagos

Antes de programar deberán concretarse:

- Esquema SQL, tipos, claves, relaciones, restricciones e índices.
- Catálogos de estados y transiciones.
- Políticas RLS y pruebas de aislamiento.
- Flujos de pago, webhooks verificados, idempotencia y recuperación.
- Cancelaciones, disputas y reembolsos.
- Procedimientos de privacidad, conservación, exportación, rectificación y supresión.

## 6. Precauciones técnicas destacadas

1. Las URLs firmadas pueden seguir siendo utilizables hasta su vencimiento; su duración deberá ser limitada y coherente con el nivel de privacidad.
2. La eliminación de archivos debe coordinarse con las referencias compartidas y con las copias de seguridad, evitando tanto borrados indebidos como reapariciones tras restaurar.
3. La confirmación de un pago deberá proceder de un evento verificado servidor a servidor. La redirección del navegador no será prueba suficiente para activar una membresía.
4. La recuperación del frontend no recupera automáticamente los datos de Supabase ni los objetos R2. Los procedimientos deberán coordinarse y probarse por separado.

## 7. Conclusión de APP 1.7.1

La auditoría confirma que existe una base funcional y tecnológica coherente para continuar con la consolidación de arquitectura.

Se identifican pendientes relevantes, pero no se aprecia una contradicción estructural que obligue a reabrir las decisiones aprobadas de APP 1.1 a APP 1.6.

**Resultado:** APP 1.7.1 — Auditoría documental integral: CERRADA Y APROBADA.

La siguiente actuación prevista es APP 1.7.2 — Arquitectura técnica consolidada, que deberá reunir los componentes, límites, flujos y dependencias sin convertir las decisiones de diseño en autorizaciones de contratación o configuración.

## 8. Límites y autorizaciones

Este documento:

- No autoriza iniciar programación.
- No autoriza crear ramas ni modificar reglas de protección de GitHub.
- No autoriza crear ni configurar proyectos de Supabase o Cloudflare.
- No autoriza crear buckets, claves, funciones, políticas o automatizaciones.
- No autoriza modificar DNS, dominios, correo o despliegues.
- No autoriza contratar servicios, activar planes de pago ni generar gastos.
- No autoriza modificar la web comercial ni sus datos.

Toda actuación posterior seguirá el procedimiento aprobado:

**CAMBIO NECESARIO → ANÁLISIS → EXPLICACIÓN DE MOTIVO → ALTERNATIVAS SI PROCEDE → DECISIÓN CONJUNTA → IMPLEMENTACIÓN → REVISIÓN → CIERRE.**

La web comercial seguirá funcionando de forma independiente. Se mantiene el principio: **si funciona, no lo toques**.
