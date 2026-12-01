# Contexto del proyecto

## Objetivo

Crear un dashboard web para una influencer, utilizando HTML y Tailwind CSS v4. El resto de los datos que no se han proporcionado serán simulados y deberán identificarse como tales.

La especificación detallada está en `specs/001-dashboard/spec.md` y las instrucciones del proyecto en `AGENTS.md`. `Ejemplo visual.png` es una referencia de diseño, no una fuente de datos.

## Datos confirmados

| Producto | Precio de venta | Comisión por venta (15 %) |
| --- | ---: | ---: |
| Producto A | 50 € | 7,50 € |
| Producto B | 120 € | 18 € |
| Producto C | 80 € | 12 € |

La influencer recibe una comisión del 15 % por cada venta generada. El importe de las ventas y las comisiones son métricas distintas.

## Estructura del dashboard

### Bloque superior: indicadores principales

- Volumen: ventas, inscripciones, usuarios activos e impresiones.
- Ingresos: ventas, comisiones, MRR y precio medio de venta.
- Engagement: tasa de engagement, interacciones totales y tasa de conversión.
- Retención: churn, permanencia y tasa de compleción del proceso de venta o suscripción.
- Rendimiento: conversiones totales, CTR y tasa de conversión.
- Satisfacción: NPS y CSAT.
- Eficiencia: coste por resultado, margen y tiempos.

### Bloque intermedio: factores que explican el resultado

- Conversión por etapas del embudo de ventas.
- Rendimiento por plataforma, como Instagram, TikTok y YouTube.
- Calidad: ratio de leads cualificados, attendance rate y pass rate.
- Rendimiento por producto: comisiones y conversión.
- Actividad por plataforma: publicaciones, stories, reels y vídeos.
- Engagement por plataforma: me gusta, comentarios, compartidos y guardados.

### Bloque inferior: detalles operacionales

- Tabla de productos: precio, comisiones generadas, conversiones y ROI.
- Tabla de plataformas: alcance, engagement, conversiones y mejor plataforma por métrica.
- Tabla de campañas: fechas, productos promocionados, resultados y rendimiento.
- Alertas: caídas o picos de conversión y anomalías de rendimiento.
- Listados con filtros: top productos, top plataformas, top campañas y oportunidades de mejora.

## Estado actual y decisiones pendientes

- El proyecto es una plantilla inicial sin dashboard implementado.
- `server.py` sirve archivos estáticos en el puerto 3000 y requiere Flask.
- La documentación propone incorporar Tailwind CSS v4 mediante su CDN para desarrollo; para producción conviene compilar los estilos.
- La implementación utilizará HTML semántico, Tailwind CSS v4 y JavaScript, con patrones reutilizables para tarjetas, gráficos y tablas. Será mobile-first y tendrá filtros y controles accesibles.
- No se utilizarán otros frameworks CSS ni CSS personalizado, salvo la excepción de Chart CSS para gráficos; queda por concretar a qué herramienta se refiere.
- Hay que definir el periodo y las fórmulas de las métricas, incluidas las bases de conversión, retención y satisfacción. El ROI necesita costes simulados y el MRR requiere simular suscripciones.
- No se necesita una base de datos ni integraciones para una primera versión con datos simulados.
- La imagen muestra ganancias del 85 % y expresa el alcance en euros; se aplicará la comisión confirmada del 15 % y se distinguirá el alcance de los importes monetarios.
- Los archivos de plan y tareas se crearán más adelante. Todavía no hay componentes, lógica de datos ni pruebas implementados.