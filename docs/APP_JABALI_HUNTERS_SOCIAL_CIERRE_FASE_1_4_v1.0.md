# APP JABALI HUNTERS SOCIAL — CIERRE DE REVISIÓN DE DESPLIEGUE Y DOMINIO

**Apartado:** APP 1.4.6 — Revisión de coherencia y cierre  
**Versión:** 1.0  
**Fecha de aprobación:** 03/12/2026  
**Estado:** APROBADO Y DOCUMENTADO

## 1. Resultado de la revisión

Se han revisado los cinco documentos aprobados de APP 1.4.1 a APP 1.4.5. La arquitectura de dominio, alojamiento, despliegue, seguridad, recuperación, DNS y HTTPS resulta coherente en su conjunto.

Se confirma la separación entre:
- La web comercial, que continuará en GitHub Pages y no se modificará en esta fase.
- La aplicación Jabalí Hunters Social, cuyo frontend se alojará en Cloudflare Pages cuando se autorice su configuración.

La revisión documental no equivale a una auditoría de una infraestructura ya desplegada: los servicios y configuraciones todavía no se han creado ni probado.

## 2. Matriz de estado consolidada

| Elemento | Decisión | Estado de ejecución |
|---|---|---|
| Dominio `app.cazadordejabalies.com` | Aprobada | No configurado |
| Cloudflare Pages, plan gratuito | Aprobada | Proyecto no creado |
| Repositorio y carpeta `app/` | Aprobados | Aplicación pendiente de desarrollo |
| React + TypeScript + Vite | Aprobados | Implementación pendiente |
| Desarrollo, previsualización y producción | Aprobados | Ramas e integraciones no configuradas |
| Revisión antes de producción | Aprobada | Procedimiento pendiente de implantación |
| Protección de `main` | Aprobada | Reglas no configuradas |
| Recuperación de versiones | Aprobada | Procedimiento no probado |
| IONOS como autoridad DNS | Aprobado | Sin cambios |
| CNAME para el subdominio `app` | Aprobado | No creado |
| HTTPS obligatorio | Aprobado | Certificado pendiente |

## 3. Condiciones adicionales aprobadas para la ejecución futura

El usuario aprueba incorporar las siguientes cuatro condiciones al procedimiento:

### 3.1 Inventario y copia de seguridad DNS

Antes de cualquier modificación en IONOS se realizará un inventario de los registros DNS existentes y se conservará una copia de su configuración para facilitar la revisión y recuperación.

### 3.2 Comprobación de registros previos

Antes de crear el CNAME se comprobará si ya existe algún registro asociado al host `app`. Cualquier conflicto o registro preexistente se analizará y explicará antes de proponer una modificación. No se sobrescribirá ni eliminará nada por defecto.

### 3.3 Protección efectiva de la rama `main`

Cuando se autorice la configuración de GitHub, se revisarán las opciones disponibles y se aplicarán las protecciones acordadas para evitar cambios de producción no revisados. La configuración efectiva deberá verificarse una vez aplicada.

### 3.4 Prueba controlada de recuperación

Antes de considerar la aplicación preparada para producción se realizará una prueba controlada del procedimiento de recuperación del frontend, documentando el resultado. La prueba no deberá poner en riesgo la web comercial ni los datos de la aplicación.

## 4. Límites de autorización

La aprobación de APP 1.4.6 cierra la revisión documental y acepta las cuatro condiciones adicionales. **No autoriza la ejecución técnica** de ninguna de ellas.

Continúan pendientes de autorización expresa:
- Crear el proyecto de Cloudflare Pages y conectarlo con GitHub.
- Crear ramas o modificar reglas de protección.
- Configurar compilaciones, variables, secretos o despliegues.
- Añadir el dominio personalizado en Cloudflare.
- Consultar o modificar registros DNS en IONOS.
- Publicar la aplicación o ejecutar pruebas que afecten a producción.
- Contratar servicios o activar opciones de pago.
- Modificar la web comercial.

No se contratarán servicios ni se generarán gastos sin autorización expresa.

## 5. Dictamen y cierre

APP 1.4.6 queda **CERRADA Y APROBADA**. La fase APP 1.4 — Despliegue y dominio queda cerrada a nivel de decisiones y documentación.

La infraestructura permanece pendiente de implementación. Antes de cada operación técnica se mantendrá el método de control de cambios del proyecto: análisis, explicación, decisión conjunta, autorización, implementación, revisión y cierre.

**Decisión:** APROBADA.  
**Resultado:** arquitectura documental coherente; ejecución técnica pendiente.
