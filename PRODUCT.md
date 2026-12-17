# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

> Decisión abierta (2026-12-17): el rumbo es ir hacia una **app mobile** más que una página web. El stack no está decidido (roadmap US L.1.1: Angular + Ionic/Capacitor vs. React Native/Flutter). Mientras tanto el código es web; si se elige React Native o Flutter, este valor pasa a `adaptive` (iOS + Android). Capacitor y mobile web siguen contando como `web`.

## Users

- **Hoy:** una persona que lleva sus **finanzas personales**: registra sus gastos e ingresos y revisa cómo le fue en el mes. La Alpha 1.0 la prueban el autor y conocidos suyos, cada uno con sus propios datos (login con Google, datos aislados por usuario).
- **Más adelante:** también finanzas compartidas de un hogar o una pareja (roadmap Epic J, "Paid by"). No está construido; no diseñar para esto todavía.

## Product Purpose

Registrar gastos e ingresos rápido y con detalle, y ver con claridad el mes seleccionado: cuánto entró, cuánto salió, el balance y en qué categorías se gastó. Éxito: cargar un movimiento en segundos y entender el mes de un vistazo, sin ruido.

## Positioning

- **ARS y USD separados:** cada movimiento tiene su moneda; los montos de monedas distintas nunca se suman ni se convierten. Pensado para Argentina (montos en formato `es-AR`, fechas en la zona horaria de Buenos Aires).
- **Detalle por gasto:** cada gasto guarda categoría, comercio ("Paid to"), cuenta, método de pago, moneda, estado y notas, y se puede ver completo en un panel de detalle.
- **Repetir un gasto con los mismos detalles** (duplicar) para no volver a cargarlo. Pendiente en el roadmap ("Duplicar", Epic C).
- **Carga rápida:** modal de alta con creación inline de categoría, cuenta y comercio, sin salir del formulario.

## Operating Context

Uso cotidiano y repetido: cargar un movimiento apenas ocurre y revisar el resumen del mes. Escritorio hoy (base de diseño 1920×1080, sin scroll de página); mobile es el rumbo (ver Platform).

## Capabilities and Constraints

- **Existe (Alpha 1.0 en curso):** gastos (alta, edición, borrado con confirmación, grilla, panel de detalle), ingresos, categorías con color e ícono propios, cuentas, métodos de pago, comercios, selector de mes global, summary cards del mes (ingresos, gastos, net balance y categoría más usada, con comparación contra el mes anterior), login con Google.
- **Próximo:** gráficos del Overview con AG Charts (donut por categoría, barras por mes); un gráfico nunca mezcla monedas.
- **Restricciones:** monedas limitadas a ARS y USD; sin conversión. La UI está en inglés por ahora (los mockups pueden venir en español). Stack: Angular 22 (zoneless, signals) + Tailwind v4 en `apps/web`; NestJS + Prisma en `apps/api`.
- **Terminología:** "Paid to" para el comercio; "Net balance" = ingresos − gastos del mes (no es el balance de una cuenta).
- **Decisiones abiertas:** stack mobile (L.1.1); presupuestos, balances y cuotas (Epic E); plan pago (Epic H).

## Brand Commitments

- Nombre: **GastoPro**.
- Lenguaje visual inspirado en **Apple HIG**: interfaz mínima, mostrar lo mínimo y llevar lo secundario a menús; claridad antes que decoración. La fuente de verdad visual es `design-system.md` (raíz del repo); los tokens viven en el `@theme` de `apps/web/src/styles.css`.

## Evidence on Hand

Solo los datos reales que cargan el autor y sus conocidos durante la alfa. No hay testimonios, métricas de uso, precios ni casos publicados: no inventarlos.

## Product Principles

1. **Claridad y detallismo:** cada dato se entiende de un vistazo, y el detalle completo está a un click.
2. **Lo mínimo a la vista:** lo secundario va a menús; nada compite con los montos.
3. **Nunca mezclar monedas:** ARS y USD siempre en líneas separadas.
4. **Cargar en segundos:** crear lo que falta sin salir del flujo; repetir lo que ya existe.

## Accessibility & Inclusion

WCAG AA como mínimo y pasar los chequeos de AXE (regla de `apps/web/.claude/CLAUDE.md`): contraste, foco visible, nombres accesibles y `aria` correctos. El texto debe respetar el zoom del navegador.
