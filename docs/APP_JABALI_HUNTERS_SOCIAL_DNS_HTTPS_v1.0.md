# APP JABALI HUNTERS SOCIAL — DNS Y HTTPS

**Apartado:** APP 1.4.5 — Dominio, DNS y HTTPS  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO Y DOCUMENTADO

## 1. Decisión aprobada

Se aprueba mantener **IONOS como proveedor y autoridad DNS** del dominio `cazadordejabalies.com`, y utilizar el subdominio:

`app.cazadordejabalies.com`

para la futura aplicación Jabalí Hunters Social.

La configuración prevista se limitará a incorporar un único registro DNS para el subdominio de la aplicación, una vez que el proyecto de Cloudflare Pages exista y se haya añadido allí el dominio personalizado.

## 2. Registro DNS previsto

- **Tipo:** CNAME.
- **Nombre/host:** `app`.
- **Destino:** el hostname `*.pages.dev` concreto que proporcione Cloudflare Pages para el proyecto.
- **TTL:** el valor admitido/recomendado por IONOS en el momento de la configuración.

El destino exacto no se fija en este documento porque depende del nombre real del proyecto de Cloudflare Pages, que todavía no se ha creado ni configurado.

El orden previsto será: primero añadir y validar el dominio personalizado en Cloudflare Pages; después crear en IONOS el CNAME indicado por Cloudflare. No se debe anticipar el registro con un destino supuesto.

## 3. Registros y servicios que deben permanecer intactos

La futura configuración no debe alterar:

- Los registros que mantienen operativa la web comercial actual.
- Los registros MX del correo electrónico.
- Los registros TXT de SPF, DKIM y DMARC, así como cualquier otro registro de autenticación o verificación de correo.
- Cualquier otro registro DNS ajeno al subdominio `app`.

No se cambiarán los servidores de nombres (nameservers), no se transferirá la gestión DNS a Cloudflare y no se migrará la zona DNS completa.

## 4. HTTPS obligatorio

La aplicación no se considerará lista para publicarse en su dominio definitivo hasta que:

- Cloudflare Pages haya validado el dominio personalizado.
- El certificado TLS/SSL correspondiente esté emitido y activo.
- La dirección `https://app.cazadordejabalies.com` cargue correctamente y sin advertencias de certificado.

La comprobación deberá realizarse antes de autorizar la publicación de producción.

## 5. Límites de esta aprobación

Esta aprobación establece la decisión técnica y permite documentarla. **No constituye autorización para ejecutar cambios o configuraciones.**

Quedan pendientes de autorización expresa e independiente:

- Crear el proyecto de Cloudflare Pages.
- Conectar el repositorio de GitHub.
- Añadir el dominio personalizado en Cloudflare Pages.
- Modificar o crear registros DNS en IONOS.
- Configurar variables, secretos, compilaciones o despliegues.
- Publicar la aplicación o modificar la web comercial.

No se contratarán servicios ni se generarán gastos. La web comercial y el correo deberán seguir funcionando sin cambios.

## 6. Criterio de aceptación y cierre

APP 1.4.5 queda cerrada documentalmente con la aprobación de estas reglas. La ejecución técnica se realizará únicamente cuando corresponda en la hoja de ruta y exista autorización expresa para cada operación que afecte a cuentas, DNS, despliegues o servicios.

**Decisión:** APROBADA.  
**Alcance:** criterio DNS y HTTPS documentado; ninguna modificación técnica ejecutada.
