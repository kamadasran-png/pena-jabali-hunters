# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE ALOJAMIENTO DEL FRONTEND v1.0

- Proyecto: Peña Jabalí Hunters — Web y Aplicación
- Fecha de aprobación: 03/12/2026
- Repositorio: `kamadasran-png/pena-jabali-hunters`
- Rama: `main`
- Estado: **APROBADA**

## 1. Decisión aprobada

Se adopta **Cloudflare Pages, en su modalidad gratuita**, como plataforma prevista para alojar y publicar el frontend de Jabalí Hunters Social.

La aplicación utilizará el subdominio aprobado:

`app.cazadordejabalies.com`

## 2. Integración prevista

- Repositorio de origen: `kamadasran-png/pena-jabali-hunters`.
- Código de la aplicación: carpeta `app/`.
- Tecnología de interfaz: React + TypeScript.
- Herramienta de construcción: Vite.
- Comando de construcción previsto: `npm run build`.
- Directorio de salida previsto: `dist`.
- Despliegue previsto mediante integración con GitHub.

Los valores técnicos anteriores describen la configuración de referencia prevista; deberán comprobarse cuando exista el proyecto ejecutable y antes de configurar el despliegue.

## 3. Separación de la web comercial

- La web comercial continuará alojada y publicada mediante el sistema actual de GitHub Pages.
- Cloudflare Pages alojará exclusivamente el frontend de la aplicación.
- No se migrará la web comercial a Cloudflare.
- No se cambiarán sus archivos, workflow ni configuración de publicación como consecuencia de esta decisión.

## 4. Condiciones económicas

- Se utilizará inicialmente el plan gratuito de Cloudflare Pages.
- No se autoriza contratar un plan de pago ni activar servicios de pago.
- No se autoriza comprar ni registrar dominios adicionales.
- Cualquier necesidad que implique coste deberá presentarse al usuario para su decisión expresa antes de activarse.

La aprobación del alojamiento del frontend no significa que todos los componentes de la aplicación —backend, base de datos, autenticación, correo o almacenamiento multimedia— vayan a ser gratuitos. Esos componentes se evaluarán por separado.

## 5. Alcance y límites de la aprobación

Esta decisión aprueba la elección de Cloudflare Pages como alojamiento previsto del frontend. **No autoriza todavía**:

- crear o configurar el proyecto en Cloudflare;
- conectar o conceder permisos a GitHub;
- configurar variables de entorno;
- modificar registros DNS en IONOS;
- apuntar el subdominio al servicio;
- desplegar o publicar la aplicación;
- contratar servicios o activar funciones de pago;
- modificar la web comercial o su publicación actual.

Cada operación técnica deberá analizarse y aprobarse antes de ejecutarse.

## 6. Criterio de seguridad y continuidad

La web comercial debe permanecer operativa e independiente. Antes de cualquier futura modificación DNS se revisarán los registros existentes y se limitará el cambio al subdominio de la aplicación, sin alterar los registros de la web ni del correo.

**DECISIÓN APP 1.4.2: CERRADA Y APROBADA.**
