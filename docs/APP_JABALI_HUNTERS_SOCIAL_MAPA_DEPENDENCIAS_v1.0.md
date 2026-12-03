# APP JABALÍ HUNTERS SOCIAL
## Mapa de dependencias y orden de trabajo
**Documento:** APP_JABALI_HUNTERS_SOCIAL_MAPA_DEPENDENCIAS_v1.0  
**Versión:** 1.0  
**Estado:** Aprobado  
**Fase:** APP 1.7.3.2 — Mapa de dependencias

## 1. Objeto
Este documento registra el mapa de dependencias entre decisiones, componentes y módulos de la aplicación social Jabalí Hunters, así como el orden de trabajo aprobado. Su finalidad es reducir bloqueos y evitar retrabajos.

## 2. Cadena principal de dependencias
La secuencia lógica general es:

1. **Modelo de datos:** entidades, tablas, relaciones, claves y restricciones.
2. **Identidad, membresías y permisos:** usuarios, socios, estados y roles.
3. **Seguridad y autorización:** RLS, control de accesos, mensajería y administración.
4. **Implementación de módulos:** comunidad, perfiles, pagos y multimedia.
5. **Pruebas y preparación del lanzamiento:** seguridad, pagos, recuperación y operación.

Esta cadena representa dependencias lógicas. No exige que todo el trabajo se ejecute estrictamente en serie: las tareas sin dependencia directa pueden avanzar en paralelo.

## 3. Dependencias por áreas

| Área | Dependencias previas | Trabajo que puede avanzar en paralelo |
|---|---|---|
| Base de datos | Modelo conceptual aprobado | Análisis de infraestructura |
| Membresías | Identidad y modelo de datos | Diseño del circuito de pagos |
| Pagos | Membresías y estados definidos | Diseño de interfaz no dependiente del pago |
| RLS y permisos | Modelo de datos y roles | Diseño visual |
| Mensajería | Usuarios, relaciones y permisos | Diseño de comunidad |
| Multimedia | Privacidad, contenidos y permisos | Diseño de perfiles y publicaciones |
| Blog | Decisión sobre encaje, permisos y publicación | Diseño editorial |
| Administración | Roles y recuperación administrativa | Monitorización |
| Despliegue | Arquitectura y definición de entornos | Diseño de módulos |

La posibilidad de trabajar en paralelo no elimina la necesidad de cerrar las dependencias antes de implementar o activar las funciones afectadas.

## 4. Relaciones de los cinco asuntos prioritarios

### A. Encaje del blog
Debe decidirse su encaje funcional, sus permisos editoriales y su relación con las publicaciones sociales. No bloquea el análisis de perfiles, membresías ni pagos.

### B. Separación de desarrollo y Preview
Debe resolverse antes de configurar los entornos y conectar las aplicaciones a sus respectivas bases de datos. No bloquea el análisis del modelo SQL.

### C. Recuperación del administrador principal
Depende del sistema de identidad, los roles administrativos y MFA. Debe quedar diseñado antes de implementar operaciones administrativas sensibles.

### D. Privacidad multimedia compartida
Depende del modelo de contenidos, privacidad y relaciones entre archivos. Debe resolverse antes de implementar descargas y autorizaciones de archivos.

### E. Pagos
Depende de los estados de membresía y de las reglas de activación. La conciliación, los reembolsos y las disputas deben diseñarse antes de poner en funcionamiento el circuito de cobro.

## 5. Orden de trabajo aprobado
Se aprueba el siguiente orden:

1. Cerrar el modelo técnico de datos y sus relaciones.
2. Resolver el diseño de membresías, estados y pagos.
3. Definir permisos, RLS y recuperación administrativa.
4. Resolver privacidad y autorización multimedia.
5. Decidir el encaje del blog.
6. Definir la separación de entornos y la configuración de infraestructura.
7. Preparar contratos técnicos entre frontend, backend y servicios externos.
8. Desarrollar módulos por bloques, con pruebas independientes.
9. Ejecutar auditoría de seguridad y pruebas de recuperación antes del lanzamiento.

Se priorizan las decisiones transversales que condicionan múltiples módulos, para evitar construir funcionalidades sobre modelos de datos o permisos que posteriormente deban rehacerse.

## 6. Límites de la aprobación
La aprobación:
- valida el mapa de dependencias y el orden de trabajo;
- no supone que los pendientes técnicos estén resueltos;
- no autoriza programación, configuración de servicios, despliegues ni cambios DNS;
- no autoriza contratación ni gastos;
- no modifica la web comercial ni sus procesos.

## 7. Siguiente paso
El siguiente apartado será **APP 1.7.3.3 — Identificación de bloqueos reales para programar**. Se distinguirán los bloqueos que impiden iniciar un módulo, los que permiten avanzar parcialmente y los que solo condicionan el lanzamiento. El resultado se presentará para revisión y aprobación antes de documentar cualquier cierre de fase.
