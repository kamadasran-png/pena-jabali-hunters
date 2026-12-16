# Jabalí Hunters Social — frontend

Primera versión navegable de la interfaz social, separada de la web comercial.

## Requisitos
- Node.js 20.19+ o 22.12+
- npm

## Desarrollo local
Desde esta carpeta:

```bash
npm install
npm run dev
```

## Comprobación de producción
```bash
npm run build
npm run preview
```

## Pantallas implementadas con datos ficticios
- **Inicio:** portada, muro cronológico, publicaciones de demostración y comunicado institucional diferenciado.
- **Comunidad:** directorio de perfiles y seguimiento local de demostración.
- **Grupos:** catálogo y ficha individual; la creación de grupos no se ofrece a usuarios.
- **JH TV:** catálogo y ficha audiovisual con reproductor de maqueta.
- **Blog:** listado y lectura de artículos de demostración.
- **Mi perfil:** publicaciones, galería personal integrada e información de perfil.
- **Accesos auxiliares:** paneles de mensajes y notificaciones, con actividad social separada de avisos de la Peña y membresía.

## Límites de esta entrega
- Las interacciones son locales y temporales; no guardan datos en un servidor.
- No hay autenticación, base de datos, SQL, RLS, pagos, almacenamiento multimedia, correo, vídeo externo ni despliegue.
- Las imágenes y los perfiles de ejemplo no representan contenido real de socios.
- No se han incorporado credenciales ni secretos.
- La web comercial existente permanece fuera de esta aplicación y no se modifica.

Antes de conectar servicios deberán completarse las decisiones técnicas pendientes, la matriz de permisos y las pruebas de seguridad.
