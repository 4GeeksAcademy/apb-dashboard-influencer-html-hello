# Plan de implementación: dashboard de influencer

## Alcance y referencias

Desarrollar una aplicación estática en español según [la especificación](spec.md), el [contexto](../../context.md) y las [instrucciones del proyecto](../../AGENTS.md). La imagen es una referencia visual, no una fuente de datos.

La primera versión utilizará HTML semántico, Tailwind CSS v4 y JavaScript. No requiere backend de negocio, persistencia, autenticación ni integraciones. Todos los datos no confirmados se identificarán como simulados.

## Fase 1: Base y datos simulados

1. Crear la página principal y cargar Tailwind CSS v4 y los módulos JavaScript. Utilizar el servidor Flask existente para desarrollo. El CDN de Tailwind requiere conexión y no está destinado a producción.
2. Preparar una única fuente de datos simulados reproducibles con al menos tres meses de información y periodos anteriores comparables.
3. Modelar productos, ventas, campañas, plataformas, costes, actividad, embudo, interacciones, encuestas y suscripciones. Registrar fecha y dimensiones atribuibles, e identificar las desconocidas.
4. Mantener unidades de venta enteras y costes sin duplicidades. Para usuarios activos y alcance, contar identidades únicas cuando existan datos suficientes; no sumar cifras únicas que puedan solaparse.
5. Utilizar por defecto los últimos 30 días disponibles, con fechas inclusivas. Para MRR, usar la última instantánea disponible al cierre del periodo y mantenerla separada de las comisiones.

**Resultado:** datos coherentes y disponibles para los tres bloques.

## Fase 2: Cálculos y filtros

1. Crear funciones reutilizables para filtrar, agregar, calcular y formatear datos. Las tasas agregadas se calcularán dividiendo la suma de numeradores entre la suma de denominadores.
	Presentar importes en euros con dos decimales y formato español, por ejemplo, 1.234,50 €. Aplicar separadores españoles también a las demás cifras, conservando su unidad: 1.234 ventas o 12,5 %. Usar un formateador centralizado y mantener los valores numéricos sin formatear para los cálculos.
2. Calcular ventas como precio por unidades, comisión como ventas por 0,15 y precio medio como ventas entre unidades. El ROI será `(comisiones − costes) / costes × 100` y el margen `(comisiones − costes) / comisiones × 100`.
3. Definir como convenciones simuladas: CTR = clics / impresiones; conversión = ventas / clics; engagement = interacciones / impresiones; churn = bajas / suscriptores activos al inicio; compleción = procesos finalizados / iniciados.
4. Calcular calidad como leads cualificados / leads, asistencia como asistentes / inscritos y aprobación como aprobados / asistentes. Indicar la población y unidad de permanencia y tiempos.
5. Calcular NPS como porcentaje de respuestas 9–10 menos porcentaje de respuestas 0–6, y CSAT como porcentaje de respuestas 4–5 en una escala de 1–5. Coste por resultado = costes / conversiones.
6. Mostrar «No disponible» ante denominadores cero o datos que no puedan atribuirse a un filtro. Comparar únicamente periodos equivalentes con datos disponibles.

**Resultado:** cálculos y filtros compartidos, independientes de la presentación.

## Fase 3: Estructura y componentes

1. Construir encabezado, navegación, filtros, contenido principal y secciones con una jerarquía clara de títulos. La navegación solo apuntará a contenido existente.
2. Crear patrones reutilizables para tarjetas KPI, gráficos de barras y tablas; mantener una estructura coherente para elementos similares.
3. Usar HTML y utilidades de Tailwind para gráficos sencillos, con valores textuales o alternativa accesible. No añadir otros frameworks CSS ni CSS personalizado; concretar la excepción de Chart CSS antes de incorporar una dependencia.
4. Aplicar diseño mobile-first, etiquetas accesibles, foco visible, teclado y tablas desplazables cuando sea necesario.

**Resultado:** base visual y componentes compartidos. Las fases de los tres bloques pueden desarrollarse en paralelo una vez definidos sus datos y componentes.

## Fase 4: Bloque superior, indicadores principales

1. Mostrar volumen: ventas, inscripciones, usuarios activos e impresiones.
2. Mostrar ingresos: importe de ventas, comisiones, MRR y precio medio de venta, sin confundirlos ni sumarlos indebidamente.
3. Mostrar engagement: tasa, interacciones totales y conversión.
4. Mostrar retención: churn, permanencia y compleción; y rendimiento: conversiones, CTR y conversión. La conversión repetida utilizará la misma definición.
5. Mostrar satisfacción: NPS y CSAT; y eficiencia: coste por resultado, margen y tiempos.
6. Identificar unidad, periodo y comparación cuando corresponda.

**Resultado:** indicadores homogéneos que responden a los filtros aplicables.

## Fase 5: Bloque intermedio, drivers

1. Representar el embudo simulado de impresiones, clics, leads, leads cualificados y ventas, con tasas entre etapas.
2. Comparar Instagram, TikTok y YouTube, y mostrar calidad de leads, asistencia y aprobación.
3. Comparar comisiones y conversión de los tres productos.
4. Mostrar publicaciones, stories, reels y vídeos por plataforma, así como me gusta, comentarios, compartidos y guardados.
5. Acompañar cada gráfico con sus valores o una alternativa textual accesible.

**Resultado:** factores explicativos coherentes con los indicadores y filtros.

## Fase 6: Bloque inferior, detalles operacionales

1. Crear la tabla de productos con precio, comisiones, conversiones y ROI; la de plataformas con alcance, engagement, conversiones y mejor plataforma por métrica; y la de campañas con fechas, productos, resultados y rendimiento. Indicar empates.
2. Implementar alertas simuladas de caída o pico de conversión de al menos un 20 % relativo frente al periodo anterior equivalente, y de coste por resultado al menos un 50 % superior. Exigir al menos 100 clics por periodo para comparar conversión o 10 conversiones por periodo para comparar coste. Informar cuando no haya datos suficientes o alertas.
3. Crear listados filtrables: productos por comisiones, plataformas por conversiones y campañas por comisiones. Para oportunidades, proponer entidades con al menos 100 clics cuya conversión sea inferior al 80 % de la tasa global bajo los mismos filtros. Mostrar los criterios.

**Resultado:** tablas, alertas y listados consistentes, incluidos estados vacíos.

## Fase 7: Integración y verificación

1. Conectar los filtros globales y de listados; permitir restablecerlos y verificar que cada bloque refleje correctamente el conjunto de datos aplicable.
2. Comprobar precios y comisiones por venta: A, 7,50 €; B, 18 €; C, 12 €. Contrastar sumas, ROI, MRR al cierre, NPS, CSAT y tasas agregadas.
3. Verificar filtros combinados, periodos sin comparación, datos no atribuibles, divisiones por cero, resultados vacíos y reglas de alertas.
	Comprobar el formato español en tarjetas, tablas, gráficos y textos accesibles, incluidos valores negativos y decimales, sin aplicar el símbolo € a métricas no monetarias.
4. Revisar móvil y escritorio: ausencia de solapamientos, controles por teclado, foco, nombres accesibles, tablas y alternativas para gráficos.
5. Ejecutar el servidor de desarrollo existente y documentar su URL. Confirmar y comunicar la dependencia de red del CDN de Tailwind.

**Resultado:** dashboard verificable conforme a los criterios de aceptación de la especificación.

## Estructura propuesta

- `index.html`: documento y estructura de la interfaz.
- `data.js`: catálogo y datos simulados.
- `metrics.js`: filtros, agregaciones y cálculos.
- `components.js`: patrones de presentación reutilizables.
- `app.js`: estado, eventos y actualización de los bloques.

Estos nombres son orientativos y pueden ajustarse durante la implementación sin añadir complejidad innecesaria.

## Supuestos y decisiones

- Las fórmulas detalladas, los umbrales y las suscripciones son supuestos de demostración, no hechos comerciales confirmados.
- La comisión confirmada del 15 % prevalece sobre el 85 % de la imagen; el alcance se expresa en personas o cuentas, no en euros.
- No se añadirá una biblioteca de gráficos si las utilidades de Tailwind cubren las necesidades. La interpretación de «Chart CSS» sigue pendiente si hiciera falta una excepción.