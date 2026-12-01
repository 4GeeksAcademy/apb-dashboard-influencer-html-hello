# Tareas: dashboard de influencer

Marcar `[X]` al completar una tarea; `[ ]` indica que está pendiente. Las fases y los criterios se detallan en [plan.md](plan.md).

## Fase 1: Base y datos simulados

- [X] Crear la página HTML y conectar Tailwind CSS v4 y los módulos JavaScript.
- [X] Preparar datos simulados reproducibles con al menos tres meses y periodos comparables.
- [X] Modelar productos, ventas, campañas, plataformas, costes, actividad, embudo, encuestas y suscripciones con sus atribuciones.
- [X] Aplicar precios y comisión confirmados y evitar duplicidades de ventas, costes y usuarios únicos.
- [X] Definir el periodo inicial y las instantáneas de MRR.

## Fase 2: Cálculos y filtros

- [X] Implementar filtros, agregaciones y formateo reutilizables.
- [X] Formatear importes en euros y cifras con separadores españoles, conservando la unidad de cada métrica.
- [X] Calcular ventas, comisiones, precio medio, MRR, ROI y margen.
- [X] Calcular tasas de engagement, conversión, CTR, churn, compleción y calidad.
- [X] Calcular NPS, CSAT, permanencia, tiempos y coste por resultado.
- [X] Gestionar denominadores cero, falta de atribución y comparaciones no disponibles.

## Fase 3: Estructura y componentes

- [X] Crear la estructura semántica y la navegación hacia secciones existentes.
- [X] Crear patrones reutilizables para tarjetas KPI, gráficos y tablas.
- [X] Añadir aviso visible de datos simulados y controles accesibles.
- [X] Adaptar componentes y tablas a móvil y escritorio, con alternativas textuales para gráficos.

## Fase 4: Bloque superior, indicadores principales

- [X] Mostrar indicadores de volumen e ingresos, distinguiendo ventas, comisiones y MRR.
- [X] Mostrar indicadores de engagement y retención.
- [X] Mostrar indicadores de rendimiento, satisfacción y eficiencia.
- [X] Mostrar unidades, periodo y comparaciones disponibles con una estructura de tarjeta coherente.

## Fase 5: Bloque intermedio, drivers

- [X] Mostrar embudo y tasas entre etapas.
- [X] Comparar el rendimiento de Instagram, TikTok y YouTube.
- [X] Mostrar leads cualificados, asistencia y aprobación.
- [X] Comparar comisiones y conversión por producto.
- [X] Mostrar actividad e interacciones desglosadas por plataforma.
- [X] Proporcionar valores o alternativas textuales accesibles para los gráficos.

## Fase 6: Bloque inferior, detalles operacionales

- [X] Crear tablas de productos, plataformas y campañas, con sus métricas y empates cuando corresponda.
- [X] Implementar alertas de caídas, picos y anomalías con reglas visibles y datos suficientes.
- [X] Crear listados filtrables de productos, plataformas, campañas y oportunidades de mejora.
- [X] Mostrar criterios de ordenación y estados sin resultados o alertas.

## Fase 7: Integración y verificación

- [X] Conectar y permitir restablecer los filtros globales y de listados.
- [X] Verificar precios, comisión del 15 %, totales, desgloses y cálculos financieros.
- [X] Verificar tasas, MRR, NPS, CSAT y gestión de denominadores cero.
- [X] Comprobar el formato español y los importes en euros en tarjetas, tablas, gráficos y textos accesibles.
- [X] Comprobar filtros combinados, datos no atribuibles, periodos sin comparación, alertas y resultados vacíos.
- [X] Comprobar la interfaz en móvil y escritorio, navegación por teclado, foco visible, tablas y gráficos accesibles.
- [X] Ejecutar el servidor de desarrollo y comunicar la dependencia de red de Tailwind mediante CDN.