# APP JABALÍ HUNTERS SOCIAL
## Orden de resolución por módulos
**Documento:** APP_JABALI_HUNTERS_SOCIAL_ORDEN_RESOLUCION_MODULOS_v1.0  
**Versión:** 1.0  
**Estado:** Aprobado  
**Fase:** APP 1.7.3.4 — Orden de resolución por módulos

## 1. Objeto
Este documento registra la secuencia aprobada para resolver dependencias y preparar la implementación de los módulos de Jabalí Hunters Social. Define los resultados exigidos para cada etapa y las reglas de ejecución.

## 2. Secuencia aprobada de ocho etapas

### Etapa 1 — Fundamentos de datos
Alcance:
- Esquema SQL.
- Entidades, relaciones y restricciones.
- Catálogos de estados.
- Migraciones y criterios de integridad.

Resultado exigido: modelo de datos aprobado y validado.

### Etapa 2 — Identidad y seguridad
Alcance:
- Registro y autenticación.
- Perfiles y privacidad.
- Roles y permisos.
- Políticas RLS.
- Recuperación del administrador y MFA.

Resultado exigido: identidad, permisos y seguridad definidos y revisados.

### Etapa 3 — Socios y pagos
Alcance:
- Solicitudes de membresía.
- Estados y vigencia.
- Número de socio permanente.
- Stripe, webhooks y conciliación.
- Reembolsos y disputas.

Resultado exigido: circuito de membresía y pagos probado, con activación basada en verificación fiable del servidor.

### Etapa 4 — Comunidad social
Alcance:
- Muro.
- Publicaciones.
- Comentarios y reacciones.
- Seguidores.
- Grupos oficiales.

Resultado exigido: comunidad funcional y protegida por las reglas de acceso aprobadas.

### Etapa 5 — Mensajería y notificaciones
Alcance:
- Conversaciones individuales.
- Seguridad y privacidad.
- Notificaciones internas.
- Correo transaccional.

Resultado exigido: mensajería y notificaciones verificadas, con aislamiento de conversaciones y entrega controlada.

### Etapa 6 — Multimedia
Alcance:
- R2 y almacenamiento privado.
- Fotografías y vídeos.
- Álbumes.
- Privacidad compartida.
- Procesamiento y recuperación.

Resultado exigido: almacenamiento multimedia seguro, autorizado y recuperable, con validaciones y límites aprobados.

### Etapa 7 — Editorial y contenidos
Alcance:
- Blog.
- Herramientas editoriales.
- Contenidos destacados.
- Integración de JH TV.

Resultado exigido: funciones editoriales delimitadas e integradas con sus permisos y proveedores definidos. JH TV podrá mantenerse como integración externa y su alcance dependerá de las decisiones específicas que se aprueben.

### Etapa 8 — Administración, pruebas y lanzamiento
Alcance:
- Panel administrativo.
- Moderación.
- Auditoría.
- Pruebas de seguridad.
- Recuperación y despliegue.

Resultado exigido: aplicación auditada y preparada para lanzamiento, sin que esta definición constituya autorización para desplegarla.

## 3. Reglas de ejecución aprobadas
1. Cada etapa tendrá su propio análisis, decisión y revisión.
2. Una etapa no se considerará terminada únicamente porque el código funcione; deberá superar también las pruebas correspondientes.
3. Los trabajos independientes podrán adelantarse en paralelo, siempre que no se salten dependencias de seguridad.
4. El orden no obliga a terminar por completo una etapa para comenzar cualquier tarea de la siguiente. Podrán adelantarse tareas independientes, como el diseño visual del muro mientras se concreta su modelo de datos, sin habilitar funcionalidades reales antes de resolver sus dependencias.

## 4. Límites de la aprobación
La aprobación de esta secuencia:
- establece el orden de resolución y los resultados exigidos;
- no declara resueltas las decisiones técnicas pendientes;
- no autoriza iniciar programación;
- no autoriza configurar servicios, crear proyectos, cuentas, bases de datos o buckets;
- no autoriza conectar proveedores, desplegar, modificar DNS, contratar ni asumir gastos;
- no modifica la web comercial ni sus procesos.

Cada inicio de implementación o configuración requerirá autorización específica posterior.

## 5. Siguiente paso
Con esta decisión queda completado el contenido de APP 1.7.3. El siguiente trabajo será la auditoría de los documentos de esta fase, la comprobación de coherencia y la preparación del documento de cierre. El cierre se presentará para revisión y aprobación expresa antes de registrarse como definitivo.
