# APP Jabalí Hunters Social 2.1.4
## Especificación funcional de interacciones sociales
**Versión:** 1.0  
**Estado:** Aprobada por el propietario del proyecto  
**Alcance:** especificación funcional y primera corrección de permisos en la demo.  
**Rama de trabajo:** `feature/app-social-shell`

> Esta especificación no acredita implementación de backend ni seguridad de producción. La demo utiliza roles simulados y estado local.

## 1. Principio general de participación
Solo los socios validados pueden crear publicaciones, reaccionar, comentar y responder. Un visitante puede consultar contenido público, pero no participar en la actividad social. Esta regla se aplica en muro, perfiles y grupos, con independencia de que la publicación sea pública o pertenezca a un grupo.

## 2. Matriz de acceso
| Operación | Visitante | Socio validado | Miembro de grupo | Propietario |
|---|---|---|---|---|
| Ver publicaciones públicas | Sí | Sí | Sí | Sí |
| Ver publicaciones solo socios | No | Sí | Sí | Sí |
| Ver publicaciones de grupo | No | Según pertenencia | Sí, en sus grupos | Sí |
| Crear publicaciones | No | Sí | Sí | Sí |
| Editar/eliminar publicaciones propias | No | Sí | Sí | Sí |
| Reaccionar y cambiar/retirar reacción | No | Sí | Sí | Sí |
| Comentar y responder | No | Sí | Sí | Sí |
| Editar/eliminar comentarios propios | No | Sí | Sí | Sí |
| Guardar publicaciones | No | Sí | Sí | Sí |
| Denunciar contenido | Pendiente de política | Sí | Sí | Sí |
| Bloquear usuarios | No | Sí | Sí | Sí |

La simulación «Miembro de grupo» representa un socio validado que pertenece a uno o más grupos. La pertenencia no concede acceso a otros grupos.

## 3. Reacciones
Se proponen siete reacciones: Me gusta, Me encanta, Me importa, Me divierte, Me asombra, Me entristece y Me enfada. Cada socio tendrá como máximo una reacción activa por publicación o comentario. Elegir otra sustituye la anterior; elegir la misma la retira. Se mostrarán recuentos y, cuando corresponda, el listado de participantes.

## 4. Conversaciones
Las publicaciones admitirán comentarios, respuestas y reacciones a comentarios. Se propone una profundidad máxima de tres niveles: comentario principal, respuesta y respuesta a respuesta. El autor podrá editar o retirar su propio comentario. La moderación podrá intervenir dentro de sus facultades. Las conversaciones deberán conservar el contexto y evitar duplicados.

## 5. Grupos
Los permisos de participación requieren simultáneamente socio validado y pertenencia al grupo cuando el contenido sea privado del grupo. Las facultades de administrador/moderador serán explícitas y separadas de la condición de autor. Se proponen aprobación de publicaciones, fijación de contenidos, cierre de comentarios, gestión de miembros y moderación, sujetos a permisos concretos.

## 6. Notificaciones
Eventos previstos: reacciones, comentarios, respuestas, menciones, invitaciones y actividad de grupos. El usuario podrá configurar categorías, marcar avisos como leídos y acceder al contenido relacionado. No se enviarán avisos duplicados ni se revelará contenido que el destinatario no pueda consultar.

## 7. Guardados, menciones, bloqueos y denuncias
Los guardados serán privados y no concederán acceso al contenido. Las menciones respetarán privacidad y bloqueos. Bloquear y denunciar serán acciones distintas. Las denuncias podrán referirse a publicaciones, comentarios, perfiles y comportamientos; se deberá definir expresamente el acceso de visitantes registrados a la denuncia.

## 8. Moderación y trazabilidad
Se distinguen autor, moderador de grupo y moderador/administrador general. La retirada de contenido será lógica y deberá conservar trazabilidad de actor, objeto, fecha, motivo y resolución cuando corresponda.

## 9. Seguridad de producción
La interfaz no será la frontera de seguridad. Cada operación debe validar en backend identidad, condición de socio, visibilidad, pertenencia al grupo y bloqueos. Los enlaces directos y notificaciones deben respetar las mismas reglas. La arquitectura aprobada contempla Supabase como autoridad de identidad/permisos y R2 para multimedia privada; las políticas RLS y funciones de servidor deberán implementarse y probarse antes de producción. Esta especificación no autoriza crear tablas ni ejecutar SQL.

## 10. Criterios de aceptación
- Visitante puede consultar contenido público, pero no publicar, reaccionar, guardar, comentar ni responder.
- Visitante no accede a contenido privado mediante URL directa.
- Socio validado puede realizar las acciones sociales permitidas.
- Un socio no miembro no accede ni interactúa en un grupo privado.
- Un miembro solo participa en los grupos a los que pertenece.
- No se puede editar contenido ajeno sin facultad de moderación.
- Los bloqueos se aplican en todas las superficies.
- Las notificaciones no filtran contenido privado.
- Las mismas restricciones se aplican en servidor, no solo en frontend.

## 11. Estado de implementación
- **Demo frontend:** primera corrección de permisos para Visitante aplicada en `app/src/App.tsx` en la rama `feature/app-social-shell`. El visitante no puede abrir el compositor para publicar, reaccionar, guardar, comentar, responder ni reaccionar a comentarios. Puede seguir consultando los comentarios visibles.
- **Pendiente:** probar visualmente la corrección en la demo y ejecutar CI/build.
- **Pendiente:** implementar el selector de siete reacciones, edición/eliminación de comentarios, menciones, notificaciones configurables y capacidades de moderación de grupos.
- **Pendiente crítico:** backend real, identidad validada, políticas RLS, autorización por operación y persistencia.
- **No realizado:** cambios en `main`, fusión de PR, creación de tablas, SQL, configuración Supabase o despliegue de producción.

## 12. Control de cambios
Cualquier ampliación de esta especificación deberá conservar el historial de decisiones del proyecto. Las pruebas de demo no se presentarán como certificación de seguridad de producción.
