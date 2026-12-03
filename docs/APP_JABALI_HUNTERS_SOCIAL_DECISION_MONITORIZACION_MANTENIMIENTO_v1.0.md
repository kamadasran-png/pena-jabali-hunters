# APP JABALÍ HUNTERS SOCIAL — DECISIÓN DE MONITORIZACIÓN, REGISTROS Y MANTENIMIENTO

**Fase:** APP 1.7.2 — Arquitectura técnica consolidada  
**Apartado:** Paso 7 — Monitorización, registros y mantenimiento  
**Versión:** 1.0  
**Estado:** APROBADA

## 1. Decisión aprobada

Se aprueba un marco de monitorización y mantenimiento organizado en siete áreas, con supervisión de servicios críticos, alertas, trazabilidad, protección de datos, control de capacidad y verificación de copias.

## 2. Disponibilidad de la aplicación

Se supervisará:
- Respuesta y disponibilidad de la aplicación.
- Acceso y registro.
- Disponibilidad de Supabase.
- Interrupciones relevantes.
- Funcionamiento de HTTPS.

Se prevé una comprobación automática periódica y alertas ante interrupciones relevantes. La frecuencia y el mecanismo concretos quedan pendientes de especificación.

## 3. Errores de frontend y backend

Se registrarán errores de navegación, autenticación, consultas, Edge Functions y operaciones incompletas. Los registros podrán incluir fecha, identificador de operación y tipo de error.

No se almacenarán contraseñas, tokens ni información privada innecesaria.

## 4. Supervisión de pagos

Se controlarán:
- Pagos iniciados y confirmados.
- Webhooks recibidos y rechazados.
- Eventos duplicados.
- Pagos pendientes de conciliación.
- Reembolsos y disputas.

Deberá poder identificarse un pago cobrado que todavía no haya producido la activación correspondiente de una membresía.

## 5. Almacenamiento multimedia

Se supervisarán:
- Espacio ocupado en R2.
- Volumen de archivos subidos.
- Errores de procesamiento.
- Archivos pendientes de validación.
- Fallos de descarga.
- Archivos huérfanos.
- Tráfico y consumo.

Se establecerán avisos al aproximarse a los límites de capacidad previstos en APP 1.6.

## 6. Seguridad

Se registrarán y supervisarán:
- Intentos de acceso anómalos.
- Fallos repetidos de autenticación.
- Cambios de roles.
- Accesos administrativos.
- Accesos excepcionales a información privada.
- Operaciones de moderación.
- Cambios en configuraciones sensibles.

No se almacenará el contenido de conversaciones privadas como mecanismo de vigilancia.

## 7. Copias de seguridad

Se comprobarán:
- Ejecución de copias diarias.
- Integridad de los archivos.
- Retención de 30 días.
- Cumplimiento del RPO máximo de 24 horas.
- Capacidad de recuperación dentro del RTO máximo de 48 horas.
- Pruebas trimestrales de restauración.

Una copia no probada no se considerará garantía suficiente de recuperación.

## 8. Informes y mantenimiento

Se aprueba un informe mensual con indicadores de:
- Disponibilidad.
- Usuarios registrados.
- Socios activos.
- Pagos e incidencias.
- Consumo multimedia.
- Errores técnicos.
- Seguridad e incidencias.
- Estado de copias y recuperación.

El informe tendrá finalidad técnica y administrativa y no servirá para inspeccionar indiscriminadamente la actividad privada de los usuarios.

## 9. Criterios operativos aprobados

1. Supervisión automática de servicios críticos.
2. Alertas ante incidencias relevantes.
3. Registro de operaciones sensibles.
4. Protección de datos personales en los registros.
5. Control periódico de costes y capacidad.
6. Verificación de copias y restauraciones.
7. Informe mensual de funcionamiento.

Se priorizarán las herramientas incluidas en Supabase y Cloudflare, siempre que sus prestaciones y límites vigentes sean suficientes. No se incorporarán plataformas de pago adicionales sin estudiar previamente su necesidad y coste.

## 10. Límites de esta aprobación

La decisión no fija todavía frecuencias exactas, umbrales de alerta, herramientas concretas, plazos de conservación de registros ni procedimientos de respuesta. Tampoco autoriza contratar servicios, configurar monitorización, desplegar o modificar infraestructura.
