# APP JABALÍ HUNTERS SOCIAL
## Inventario y clasificación inicial de dependencias
**Documento:** APP_JABALI_HUNTERS_SOCIAL_INVENTARIO_CLASIFICACION_DEPENDENCIAS_v1.0  
**Versión:** 1.0  
**Estado:** Aprobado  
**Fase:** APP 1.7.3.1 — Dependencias y pendientes

## 1. Objeto
Este documento registra la clasificación inicial de dependencias y asuntos pendientes de la aplicación social Jabalí Hunters. La clasificación sirve para ordenar el trabajo posterior; no supone que se hayan configurado servicios, contratado proveedores, iniciado programación ni autorizado gastos.

## 2. Criterios de clasificación
- **Grupo 1:** decisiones imprescindibles antes de desarrollar los módulos funcionales afectados.
- **Grupo 2:** decisiones y configuraciones necesarias durante el desarrollo.
- **Grupo 3:** requisitos que deben estar resueltos y verificados antes del lanzamiento.
- **Grupo 4:** mejoras y ampliaciones que pueden abordarse después del lanzamiento.

La pertenencia a un grupo no implica que todos sus elementos bloqueen el desarrollo completo. Los elementos del Grupo 1 bloquean únicamente los módulos que dependen directamente de ellos.

## 3. Grupo 1 — Imprescindibles antes de desarrollar los módulos afectados
1. Esquema SQL: tablas, relaciones, claves y restricciones.
2. Políticas RLS para controlar el acceso a los datos.
3. Modelo técnico de membresías: estados, transiciones y reglas de vigencia.
4. Arquitectura de pagos: webhooks, idempotencia y conciliación.
5. Modelo técnico de permisos para usuarios gratuitos, socios y roles administrativos.
6. Seguridad de mensajería: aislamiento y autorización de acceso a conversaciones.
7. Arquitectura multimedia: autorización, validación y acceso a objetos privados en R2.

Estos elementos deben concretarse antes de implementar los módulos funcionales correspondientes. No impiden necesariamente avanzar en tareas de interfaz que no dependan de ellos.

## 4. Grupo 2 — Necesarios durante el desarrollo
1. Región y configuración del proyecto Supabase.
2. Decisión sobre la separación de proyectos para desarrollo y Preview.
3. Buckets, prefijos y políticas de almacenamiento R2.
4. Proveedor de correo transaccional.
5. Formatos y límites técnicos definitivos para vídeo.
6. Duración de autorizaciones temporales, tratamiento de caché y revocación.
7. Tratamiento de archivos asociados a contenidos con distintos niveles de privacidad.
8. Procedimiento de recuperación del administrador principal.
9. Gestión, custodia y rotación de secretos.

## 5. Grupo 3 — Necesarios antes del lanzamiento
1. Revisión de cumplimiento del RGPD y normativa aplicable.
2. Plazos de conservación, eliminación y anonimización.
3. Procedimientos para el ejercicio de derechos de los usuarios.
4. Pruebas de seguridad y de las políticas RLS.
5. Pruebas reales de pagos, webhooks y conciliación.
6. Pruebas de copia y recuperación de Supabase y R2.
7. Alertas y monitorización operativas.
8. Protección efectiva de la rama principal `main`.
9. Procedimiento de respuesta a incidentes.
10. DNS, dominio y HTTPS operativos.
11. Revisión legal de condiciones de uso, privacidad y demás textos necesarios.

## 6. Grupo 4 — Evolución posterior al lanzamiento
1. Mejoras y ampliaciones de JH TV.
2. Ampliaciones de grupos y funciones de comunidad.
3. Informes y analítica avanzados.
4. Automatizaciones adicionales.
5. Nuevas funciones sociales.
6. Mejoras de capacidad según el crecimiento y uso real.

La inclusión en este grupo no impide adelantar una decisión si una necesidad real del lanzamiento la hace imprescindible.

## 7. Cinco asuntos prioritarios que requieren análisis específico

### A. Encaje del blog
El encaje del blog en los ocho módulos lógicos no está definido. Debe decidirse si se articula como módulo editorial diferenciado o si forma parte del módulo de comunidad, delimitando permisos, publicación y administración.

### B. Separación de desarrollo y Preview
Debe analizarse si desarrollo y Preview compartirán un proyecto Supabase de pruebas o utilizarán proyectos separados. Compartirlo puede simplificar la gestión y el coste, pero aumenta el riesgo de interferencias entre pruebas y trabajos simultáneos. La decisión debe considerar aislamiento, seguridad, mantenimiento y coste.

### C. Recuperación del administrador principal
Debe definirse un procedimiento seguro de recuperación que no dependa de una única cuenta o persona, con verificación de identidad, trazabilidad y controles contra la toma indebida de privilegios.

### D. Privacidad de archivos multimedia compartidos
Debe resolverse cómo se aplica la privacidad cuando un mismo archivo está asociado a publicaciones, álbumes u otros contenidos con niveles de acceso diferentes. El diseño no permitirá que una asociación más abierta amplíe indebidamente el acceso concedido por otra más restrictiva. Se deberá definir la regla técnica de autorización y sus consecuencias para visualización, enlaces temporales, caché y eliminación.

### E. Estados y conciliación de pagos
Deben diferenciarse técnicamente, como mínimo, los estados de pago confirmado, membresía activada, reembolso, disputa y pago pendiente de revisión. La activación de la membresía dependerá de la verificación fiable del evento de pago en el servidor; no bastará una redirección del navegador. Se definirán idempotencia, conciliación y tratamiento de incidencias.

## 8. Límites de esta aprobación
La aprobación de esta clasificación:
- valida el inventario y su orden inicial de análisis;
- no equivale a aprobar las soluciones técnicas definitivas de cada pendiente;
- no autoriza crear o configurar proyectos, bases de datos, buckets, DNS, cuentas o servicios;
- no autoriza programación, despliegues, contratación ni gastos;
- no modifica la web comercial ni sus procesos actuales.

## 9. Siguiente paso
El siguiente apartado será **APP 1.7.3.2 — Mapa de dependencias**, para identificar qué decisiones bloquean a otras, cuáles pueden resolverse en paralelo y qué secuencia minimiza retrabajos. Su resultado se presentará para revisión y aprobación antes de documentar cualquier cierre de fase.
