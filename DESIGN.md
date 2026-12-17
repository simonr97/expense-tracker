---
name: GastoPro
description: Gastos e ingresos personales en ARS y USD, claros de un vistazo.
colors:
  canvas: "#e4e8ee"
  surface: "#ffffff"
  surface-soft: "#f8fafc"
  muted: "#eef2f7"
  hover: "#f1f6ff"
  action-blue: "#0064c8"
  action-blue-deep: "#0055b3"
  action-blue-soft: "#e8f2ff"
  action-blue-selected: "#d6e9ff"
  action-blue-border: "#b9d8ff"
  ink: "#111827"
  ink-secondary: "#475569"
  ink-tertiary: "#64748b"
  ink-disabled: "#cbd5e1"
  line-light: "#e5eaf1"
  line-medium: "#d7dee8"
  gain: "#22c55e"
  gain-soft: "#dcfce7"
  gain-strong: "#15803d"
  gain-text: "#166534"
  loss: "#ef4444"
  loss-soft: "#fee2e2"
  loss-text: "#b91c1c"
  loss-strong: "#dc2626"
  loss-border: "#fecaca"
  caution: "#f59e0b"
  caution-soft: "#fef3c7"
  category-default: "#768bad"
typography:
  amount:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', 'Segoe UI', sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.25
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', 'Segoe UI', sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 400
  caption:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Inter', 'Segoe UI', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
spacing:
  unit: "4px"
  control-x: "12px"
  card: "20px"
  gap: "16px"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.action-blue-deep}"
  button-destructive:
    backgroundColor: "{colors.loss-strong}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "44px"
  button-destructive-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.loss-text}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "44px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "40px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "20px"
  nav-item:
    textColor: "{colors.ink-secondary}"
    rounded: "10px"
    height: "44px"
  nav-item-selected:
    backgroundColor: "{colors.action-blue-selected}"
    textColor: "{colors.action-blue}"
  chip-create:
    backgroundColor: "{colors.action-blue-soft}"
    textColor: "{colors.action-blue}"
    rounded: "9999px"
---

# Design System: GastoPro

<!-- Generado con Impeccable `document` (modo scan, sin motor) el 2026-12-17 en la rama exp/design-exploration.
     Actualizado el mismo día con las decisiones D1-D10. Es un BORRADOR para comparar: la fuente de verdad sigue siendo design-system.md. -->

## Overview
**Creative North Star: "The Clear Desk"**

Un escritorio ordenado: cada cosa en su lugar, lo que se usa a mano y lo secundario guardado en menús. La interfaz acompaña al contenido y no compite con él: los montos y las categorías son lo que se mira; el resto (bordes, sombras, color) solo ordena.

El sistema actual es un "soft dashboard" de inspiración macOS, en versión "plano suave": un canvas gris azulado y, encima, superficies blancas separadas por contraste y borde fino, con una sombra fría apenas visible. El azul se reserva para la acción primaria, el foco y la selección; los colores de categoría son acentos chicos, nunca fondos grandes.

Rechazos confirmados: dashboards recargados (muchos widgets, color saturado de fondo, gráficos decorativos), look de banco tradicional (denso, gris, burocrático) y el estilo "hecho por IA" (degradados violeta-azul, cards dentro de cards, íconos en cuadradito arriba de cada título).

**Key Characteristics:**
- Canvas gris + superficies blancas; una sola superficie por bloque.
- Azul solo para acción, foco y selección.
- Montos grandes y sobrios; ARS y USD siempre en líneas separadas.
- Lo mínimo a la vista; lo secundario en menús.

> Dirección del rediseño **aplicada el 2026-12-17** (D4 + D9): profundidad más plana, separando por contraste y bordes antes que por sombra.

## Colors
Paleta fría y contenida: neutros gris azulado, un solo azul de acción y verde, rojo y ámbar solo para estados.

### Primary
- **Action Blue** (#0064c8): botón primario, foco, selección, links. Hover **Action Blue Deep** (#0055b3). 2026-12-17: oscurecido desde #0a84ff (3.65:1 con texto blanco) para pasar AA.
- **Action Blue Soft / Selected / Border** (#e8f2ff / #d6e9ff / #b9d8ff): fondos suaves, elemento seleccionado y bordes en hover. Soft casi no se distingue sobre blanco: para fondos visibles se usa Selected.

### Neutral
- **Canvas** (#e4e8ee): el fondo de la app, detrás de todas las superficies.
- **Surface** (#ffffff), **Surface Soft** (#f8fafc) y **Muted** (#eef2f7): superficies, fondo secundario dentro de una card, y pastillas y placeholders.
- **Ink** (#111827), **Ink Secondary** (#475569), **Ink Tertiary** (#64748b; 4.76:1 sobre blanco, no usar como texto sobre Muted ni Canvas), **Ink Disabled** (#cbd5e1): jerarquía de texto.
- **Line Light** (#e5eaf1) y **Line Medium** (#d7dee8): divisores y bordes de cards; bordes de inputs y botones.

### Estados
- **Category Default** (#768bad): color de una categoría sin elegir (avatar por defecto, ícono `receipt-text`).
- **Gain Strong** (#15803d): fondo verde lleno con texto blanco (5.02:1). **Gain Text** (#166534): texto verde sobre blanco y hover (7.13:1). Gain como fondo con texto blanco no llega a AA.
- **Gain** (#22c55e / soft #dcfce7), **Loss** (#ef4444 / soft #fee2e2), **Caution** (#f59e0b / soft #fef3c7).
- **Loss Text** (#b91c1c): rojo para texto sobre blanco (6.5:1); Loss como texto no llega a AA.
- **Loss Strong** (#dc2626): fondo del botón destructivo sólido (texto blanco 4.83:1). **Loss Border** (#fecaca): borde del destructivo con contorno.

### Named Rules
**The One Blue Rule.** El azul significa "acá actuás o esto está elegido"; nunca decora.
**The Separate Currencies Rule.** Un monto en ARS y uno en USD nunca comparten línea ni total.

## Typography
**Font:** la tipografía del sistema (SF Pro en Apple, Segoe UI en Windows, Inter de respaldo); sin fuentes web.

### Hierarchy
- **Amount** (600, 24px, 1.25; token `text-amount`): montos de cards, panel de detalle y vistas previas. Nunca truncados.
- **Title** (600, 14px): títulos de card.
- **Body** (400, 14px): inputs, items de lista, navegación.
- **Label** (400, 13px, Ink Secondary; token `text-label`): labels de formulario y tabla.
- **Caption** (400, 12px): comparaciones y textos secundarios.

Escala completa disponible: 12 / 13 / 14 / 15 / 16 / 18 / 22 / 24 / 28 / 34. Nada por debajo de 12px.

## Layout
Escala de espaciado de 4px. Shell en grilla a toda la ventana sin scroll de página desde 1920×1080: sidebar | contenido | panel de detalle (25rem, se abre al elegir un gasto). Padding de 16px de canvas alrededor y 16px entre superficies. Cards con 20px de padding. Topbar en una sola fila: el mes como título a la izquierda y las acciones a la derecha. La banda del mes se adapta al ancho de su contenedor (container queries), no al de la ventana. La grilla crece con sus filas hasta el espacio disponible.

## Elevation & Depth
Plano suave: contraste canvas/superficie, más borde Line Light, más una sombra fría mínima. La sombra marcada es solo para lo que flota.

**Shadow Vocabulary**
- xs `0 1px 2px rgba(15,23,42,.04)`: cards, sidebar, panel, controles sueltos, inputs y botones con borde.
- sm `0 4px 12px rgba(15,23,42,.06)`: logo y segmento seleccionado.
- md `0 12px 28px rgba(15,23,42,.10)`: dropdowns y popovers.
- lg `0 24px 60px rgba(15,23,42,.16)`: modals y menú de usuario.
- Botones llenos (primario, destructivo sólido): sin sombra.

**The One Shadow Per Branch Rule.** Una card padre lleva sombra (xs); sus hijos se separan con divisores o con Surface Soft, nunca con otra card con sombra.

## Shapes
Esquinas suaves y consistentes: 12px para controles (inputs, botones), 16px para cards, 24px para modals; pastillas completamente redondeadas. Excepciones fijas: 14px para dropdowns y 10px para items de lista de 44px.

## Components
- **Buttons.** Primario: azul lleno, 44px de alto, texto 14px semibold, sin sombra y hover más profundo; deshabilitado al 60% de opacidad con el texto de la acción en curso. Secundario: blanco con borde Line Medium, texto Ink y hover con fondo Hover. Destructivo con contorno: blanco, borde Loss Border, texto Loss Text y hover Loss Soft. Destructivo sólido (confirmación): Loss Strong con texto blanco, hover Loss Text.
- **Inputs.** 40px de alto, borde Line Medium, radio de 12px; foco con borde azul y anillo azul al 12% de 4px; placeholder en Ink Tertiary.
- **Cards.** Superficie blanca, radio de 16px, borde Line Light, sombra xs y 20px de padding.
- **Month title.** El mes seleccionado es el título de la página (22px semibold) a la izquierda de la topbar, con las flechas anterior/siguiente antes del título para que no se muevan al cambiar el largo del nombre.
- **Month band.** Una sola card que se lee como una cuenta, Income − Expenses = Net, en lugar de una fila de KPIs iguales. El Net lidera (28px, columna más ancha, sin fondo propio); ícono de 20px junto a cada título de 14px, sin tile; montos sin pastilla de moneda y sin truncar. Cada comparación va pegada a su monto (al lado desde 80rem de banda, debajo por debajo, todas juntas); pasado ±100% muestra la diferencia en plata; sin datos, "None in <mes>". El Net agrega "was <valor anterior>". La categoría más usada es un dato chico en el pie. Un error muestra un solo aviso con "Try again".
- **Navigation.** Items de 44px con radio de 10px; hover con fondo Hover y texto azul; seleccionado con Action Blue Selected, texto azul y semibold.
- **Dropdowns.** Superficie blanca, radio de 14px, sombra md e items de 44px; check de 16px en el seleccionado.
- **Chip "+ Create X".** Pastilla Action Blue Soft con texto azul de 12px e ícono `plus`, junto al label.
- **Dialog headers.** Ícono de 24px junto al título, sin tile de color (azul para crear o actualizar, verde para income, rojo para borrar).
- **Category badge / avatar.** Color guardado por el usuario: fondo al 15% con blanco, ícono al 55% con negro (AA con toda la paleta; el peor, lima, da 5.25:1).

## Do's and Don'ts
### Do:
- **Do** usar los tokens del `@theme`; si un color se repite y no tiene token, agregarlo.
- **Do** reservar Action Blue (#0064c8) para acción, foco y selección.
- **Do** pasar AA en todo: texto 4.5:1, foco y estados 3:1; los botones sin borde muestran el foco con un anillo sólido de 2px con offset.
- **Do** mostrar ARS y USD en líneas separadas.
- **Do** usar Loss Text (#b91c1c) para texto rojo sobre blanco.
- **Do** separar los hijos de una card con divisores Line Light o con Surface Soft.

### Don't:
- **Don't** anidar cards con sombra dentro de cards.
- **Don't** usar color de categoría como fondo grande saturado.
- **Don't** escribir hex sueltos en templates.
- **Don't** truncar un monto: un número cortado es un dato falso.
- **Don't** usar degradados violeta-azul ni íconos en cuadradito junto a los títulos (cards y diálogos). El logo y el avatar de una categoría real no cuentan.
- **Don't** llenar la pantalla de widgets o gráficos decorativos.
