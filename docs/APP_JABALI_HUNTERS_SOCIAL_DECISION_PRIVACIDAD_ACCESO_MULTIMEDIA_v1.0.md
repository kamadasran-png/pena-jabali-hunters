# APP JABALÍ HUNTERS SOCIAL
## Decisión APP 1.6.2 — Privacidad y acceso a los archivos multimedia
**Versión:** 1.0  
**Estado:** Aprobado  
**Ámbito:** Reglas funcionales de privacidad y acceso multimedia

### 1. Principio general
El acceso a un archivo multimedia deberá respetar la configuración de privacidad del perfil, publicación, álbum o grupo al que pertenezca. La autorización se comprobará en el servidor; no bastará con ocultar elementos en la interfaz.

### 2. Niveles de privacidad aprobados
Se establecen como niveles funcionales:
- **Público:** cualquier visitante, incluso sin cuenta, cuando el contenido esté habilitado para visitantes.
- **Usuarios registrados:** personas autenticadas en la aplicación.
- **Seguidores:** seguidores autorizados por el propietario del perfil.
- **Grupo:** miembros aceptados del grupo correspondiente.
- **Privado:** exclusivamente el propietario y las personas expresamente autorizadas, cuando esa autorización esté habilitada.

La disponibilidad concreta de cada nivel según el tipo de contenido y las reglas de producto se precisará en el diseño técnico.

### 3. Fotografías de perfil
- Cada usuario podrá elegir si su perfil es público o privado, conforme a la decisión conceptual aprobada sobre `privacidad_perfil`.
- La visibilidad de la fotografía de perfil respetará la del perfil.
- Las fotografías privadas no podrán consultarse mediante enlaces directos sin autorización.

### 4. Publicaciones y archivos asociados
- Las fotografías y vídeos respetarán la privacidad de la publicación a la que estén asociados.
- Si una publicación se oculta o elimina, sus archivos dejarán de estar disponibles para el público que antes podía consultarlos, sin perjuicio de las necesidades legítimas de moderación, conservación o cumplimiento.
- Un archivo asociado a contenido privado no podrá hacerse público por el mero hecho de conocer o compartir su dirección.

### 5. Álbumes
- Cada álbum tendrá su propia configuración de privacidad.
- Los archivos consultados desde un álbum respetarán la privacidad de este.
- Un cambio de privacidad del álbum se aplicará a los archivos al acceder a ellos desde dicho álbum.
- Si un mismo archivo está asociado a otros contenidos, las reglas de acceso deberán impedir que una vía alternativa permita eludir una restricción más exigente. El detalle de relaciones y precedencia se concretará técnicamente.

### 6. Vídeos
Los vídeos sociales estarán sujetos a las mismas reglas de privacidad y autorización que las fotografías. No se permitirá acceder a vídeos privados mediante la URL original del archivo ni mediante enlaces compartidos fuera de la aplicación.

### 7. Moderación y accesos administrativos excepcionales
- Los moderadores podrán revisar archivos cuando exista una denuncia o una necesidad legítima de moderación dentro de sus atribuciones.
- Los accesos excepcionales a contenido privado deberán limitarse a la finalidad legítima, al personal autorizado y quedar registrados.
- El rol administrativo, por sí solo, no concede acceso indiscriminado a conversaciones ni a archivos privados.
- Se mantiene la exigencia de trazabilidad de actuaciones sensibles aprobada en APP 1.5.6.

### 8. Protección técnica requerida
La futura solución deberá contemplar:
- Almacenamiento privado para archivos restringidos.
- URLs temporales y firmadas cuando proceda.
- Verificación de permisos en el servidor y en las políticas de acceso al almacenamiento.
- Protección frente a enlaces directos compartidos fuera de la aplicación.
- Registro de accesos administrativos excepcionales.
- Revocación o expiración del acceso cuando cambien los permisos o el contenido deje de estar disponible.

### 9. Aspectos pendientes
Esta decisión no determina todavía:
- El proveedor de almacenamiento ni su configuración.
- La implementación concreta de políticas de acceso, RLS o Storage policies.
- La duración de URLs firmadas, mecanismos de caché o revocación.
- La precedencia técnica en archivos asociados a varios contenidos.
- La matriz detallada de permisos por tipo de usuario y contenido.
- Las obligaciones específicas de conservación, supresión y respuesta a solicitudes de privacidad.

Estos aspectos se desarrollarán en apartados posteriores y requerirán revisión antes de su implementación.

### 10. Aprobación y efecto
El usuario aprueba los cinco niveles de privacidad y las reglas funcionales de los apartados 1 a 8. La decisión permite continuar el análisis de APP 1.6, pero no autoriza contratación, configuración de servicios ni programación.

---
**Proyecto:** Jabalí Hunters Social  
**Fase:** APP 1.6 — Almacenamiento multimedia
