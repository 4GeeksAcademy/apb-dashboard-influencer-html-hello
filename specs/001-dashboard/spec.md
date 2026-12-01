# Especificación: dashboard de influencer

## Objetivo y alcance

Crear un dashboard en español para consultar el rendimiento comercial y de contenido de una influencer. Debe funcionar en móvil y escritorio, utilizar datos simulados identificados como tales y presentar los tres bloques descritos en [context.md](../../context.md). No se requieren autenticación, backend de negocio, persistencia ni integraciones con plataformas para esta primera versión.

La referencia visual es [Ejemplo visual.png](../../Ejemplo%20visual.png): aporta una dirección de diseño para la navegación, las tarjetas, los indicadores, las barras y las tablas, pero no sustituye los requisitos funcionales ni los datos confirmados.

## Datos y reglas de negocio

| Producto | Precio | Comisión por venta |
| --- | ---: | ---: |
| A | 50 € | 7,50 € |
| B | 120 € | 18 € |
| C | 80 € | 12 € |

- La comisión es el 15 % del importe de cada venta, no el 85 % que aparece en la referencia visual.
- Las ventas, campañas, fechas, costes, plataformas, suscripciones y demás datos no proporcionados son ejemplos simulados. Deben etiquetarse visiblemente y mantener coherencia entre tablas, gráficos y totales.
- Utilizar una única fuente de datos simulados y funciones de cálculo reutilizables; evitar escribir totales independientes que puedan contradecir los registros.
- Definir el periodo seleccionado y la atribución de cada registro a producto, plataforma y campaña. No duplicar una venta al agregarla en distintas dimensiones.
- Importe de ventas = suma de precio × unidades vendidas. Comisiones = importe de ventas × 0,15. Precio medio = importe de ventas / unidades vendidas.
- Presentar todos los importes monetarios en euros, con dos decimales y formato español: coma decimal, punto para millares y símbolo después del valor, por ejemplo, 1.234,50 €. Aplicar el mismo criterio en tarjetas, tablas, gráficos y textos accesibles.
- Formatear las demás cifras con separadores españoles según su unidad: por ejemplo, 1.234 ventas y 12,5 %. No añadir el símbolo de euro a porcentajes, conteos, alcance ni otras métricas no monetarias.
- ROI del producto = (comisiones atribuidas − coste atribuido) / coste atribuido × 100. Margen = (comisiones − costes) / comisiones × 100. Identificar los costes como simulados y mostrar «No disponible» cuando el denominador sea cero.
- MRR: facturación mensual recurrente simulada de suscripciones activas; identificarla por separado de las ventas y comisiones para no sumarla indebidamente a las ganancias de la influencer.
- Documentar las bases y unidades de las tasas: conversión, CTR, engagement, churn, compleción, leads cualificados, asistencia y aprobación. Calcular cada tasa a partir de sus datos de origen y mostrar «No disponible» cuando no exista denominador.
- NPS = porcentaje de promotores menos porcentaje de detractores; CSAT = porcentaje de respuestas satisfechas. Permanencia y tiempos deben indicar su unidad y población. Los valores y respuestas son simulados.

## Requisitos funcionales

### 1. Indicadores principales

Mostrar tarjetas o indicadores consistentes para:

- Volumen: ventas, inscripciones, usuarios activos e impresiones.
- Ingresos: importe de ventas, comisiones, MRR y precio medio de venta.
- Engagement: tasa de engagement, interacciones totales y tasa de conversión.
- Retención: churn, permanencia y tasa de compleción del proceso de venta o suscripción.
- Rendimiento: conversiones totales, CTR y tasa de conversión.
- Satisfacción: NPS y CSAT.
- Eficiencia: coste por resultado, margen y tiempos.

La tasa de conversión puede reutilizarse en engagement y rendimiento, siempre con la misma definición y datos.

### 2. Factores que explican el resultado

- Embudo de ventas con etapas y tasas de conversión entre etapas.
- Comparación por plataforma, incluyendo Instagram, TikTok y YouTube.
- Leads cualificados, tasa de asistencia y tasa de aprobación.
- Comisiones y conversión por producto.
- Publicaciones, stories, reels y vídeos por plataforma.
- Me gusta, comentarios, compartidos y guardados por plataforma.

### 3. Detalles operacionales

- Tabla de productos con precio, comisiones, conversiones y ROI.
- Tabla de plataformas con alcance, engagement y conversiones; identificar la mejor plataforma para cada métrica.
- Tabla de campañas con fechas, productos promocionados, resultados y rendimiento.
- Alertas de caídas, picos y anomalías basadas en reglas y comparaciones explícitas con datos simulados; mostrar un estado sin alertas cuando corresponda.
- Listados filtrables de top productos, top plataformas, top campañas y oportunidades de mejora; indicar el criterio de ordenación.

## Filtros e interacción

- Ofrecer filtros accesibles de periodo, plataforma y producto, además de los filtros pertinentes para los listados. Los filtros globales actualizan todos los bloques aplicables a partir del mismo conjunto de datos.
- Cuando una métrica no pueda atribuirse a una dimensión, indicarlo en vez de presentar una cifra global como si estuviera filtrada. Mostrar estados vacíos y permitir restablecer filtros.
- Las comparaciones con periodos anteriores deben usar periodos equivalentes y datos disponibles; de lo contrario, indicar que no hay comparación.
- No incluir controles, navegación ni acciones que aparenten funcionar sin una respuesta real. La referencia visual no obliga a implementar creación de campañas ni exportación.

## Diseño y tecnología

- HTML semántico con estructura clara de encabezados, navegación, contenido principal, secciones y tablas con encabezados asociados.
- Tailwind CSS v4 como único framework de estilos. No añadir CSS personalizado ni otros frameworks CSS; únicamente se contempla una excepción para Chart CSS en los gráficos, pendiente de concretar.
- JavaScript para cálculos, filtros y actualización de la interfaz. Mantener separados los datos, las reglas de cálculo y la presentación mediante funciones o módulos sencillos.
- Reutilizar patrones de componentes para tarjetas KPI, gráficos y tablas, de forma que métricas similares sean fáciles de comparar.
- Diseño mobile-first, sin solapamientos ni pérdida de contenido; las tablas anchas deben seguir siendo utilizables en pantallas pequeñas.
- Controles con etiquetas, acceso mediante teclado y foco visible; contraste suficiente y comunicación de estados sin depender solo del color. Cada gráfico debe disponer de valores o alternativa textual accesible.

## Criterios de aceptación y verificación

1. Se muestran los tres bloques y todas las métricas y detalles enumerados, con datos simulados identificados.
2. Los precios son 50 €, 120 € y 80 €, y cada venta genera una comisión del 15 %. Los totales y los desgloses coinciden para un mismo filtro.
3. Los filtros actualizan los bloques correspondientes, permiten restablecerlos y gestionan resultados vacíos y datos no atribuibles.
4. Los gráficos tienen alternativa accesible y los controles, tablas y navegación funcionan con teclado en móvil y escritorio.
5. Se verifica la lógica de ventas, comisiones, tasas, ROI, división por cero y filtros, además de los principales recorridos de interfaz y los estados vacíos.
6. Los importes se muestran en euros con dos decimales y las cifras utilizan separadores españoles, sin asignar moneda a métricas que no son monetarias.

## Inconsistencias y decisiones pendientes

- La imagen usa «My Earnings (85%)», mientras que la regla confirmada establece una comisión del 15 %. Prevalece el 15 %.
- La imagen etiqueta como alcance valores expresados en euros; en el dashboard el alcance debe expresarse en personas o cuentas y las ventas en euros.
- Algunos importes de ejemplo de la imagen no representan cantidades enteras a los precios confirmados; deben generarse ventas simuladas coherentes, sin copiar esas cifras literalmente.
- La imagen no cubre todos los indicadores y tablas solicitados; es una referencia visual, no una lista completa de funcionalidades.
- «Chart CSS» no identifica inequívocamente una herramienta. Concretar si se refiere a Charts.css antes de introducirla; si los gráficos se pueden realizar con utilidades de Tailwind, no es necesario añadir otra dependencia CSS.
- Deben concretarse las definiciones de cada tasa, las etapas del embudo, la atribución de costes y los umbrales de alertas al implementar los datos simulados. MRR y suscripciones no son datos reales confirmados.