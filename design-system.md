# GastoPro — Design System

**Fuente de la verdad para todo el trabajo visual de `apps/web`.** Spec original provisto por Simón (2026-09-24), inspirado en Apple HIG. Reconciliado con el código el 2026-10-10: desde esa fecha, si el código y este documento no coinciden, manda este documento — salvo que se decida explícitamente cambiarlo (y entonces se actualiza acá primero).

Usar los valores tal cual. No reinterpretarlos.

## Filosofía
"La interfaz acompaña al contenido, no compite con él." Claridad antes que decoración, datos fáciles de leer, acciones primarias evidentes, uso moderado del color, profundidad sutil, diseño consistente desktop/mobile.

## Idioma
Toda la UI está en **inglés** por ahora: textos, placeholders, `aria-label`, estados vacíos y locale de `Intl` (`'en'`; ver la decisión abierta en "Formato de valores"). Los mockups pueden venir con textos en español — se copia el diseño, no el idioma.

## Cómo se usan los tokens
Los tokens viven en el bloque `@theme` de [`apps/web/src/styles.css`](apps/web/src/styles.css) (Tailwind v4). Tailwind genera las utilidades a partir del nombre de la variable:

| Variable | Utilidad |
|---|---|
| `--color-X` | `bg-X`, `text-X`, `border-X`, `ring-X`, `divide-X`… |
| `--radius-X` | `rounded-X` |
| `--shadow-X` | `shadow-X` |
| `--text-X` | `text-X` (tamaño) |

Por eso algunos nombres se duplican: `--color-bg-surface` → `bg-bg-surface`, `--color-text-primary` → `text-text-primary`.

Reglas:
- Usar siempre el token. No escribir hex a mano en templates (`bg-[#…]`) si existe un token; si un color se repite y no tiene token, se agrega al `@theme`.
- Excepciones aceptadas: valores que una librería pide en TypeScript (tema de AG Grid). *(2026-12-17: la sombra de color del botón primario dejó de ser excepción; se quitó, ver "Sombras".)*

## Paleta de colores

**Fondo**
```
--color-bg-app:          #E4E8EE   → canvas (2026-10-10: oscurecido desde #F5F7FA para que el gris sea evidente, ver "Superficies y composición")
--color-bg-surface:      #FFFFFF
--color-bg-surface-soft: #F8FAFC
--color-bg-muted:        #EEF2F7
--color-bg-hover:        #F1F6FF   → hover de filas, items de dropdown, items de navegación
```

**Azul principal**
```
--color-primary:        #0064C8   → 2026-12-17 (AA): oscurecido desde #0A84FF. Texto blanco 5,74:1; como texto sobre blanco 5,74:1, sobre primary-selected 4,64:1
--color-primary-hover:  #0055B3   → 2026-12-17: desde #0071E3. Texto blanco 7,12:1
--color-primary-soft:     #E8F2FF   → fondos azules suaves
--color-primary-selected: #D6E9FF   → fondo de elemento seleccionado (sidebar, opciones de dropdown, fila seleccionada de AG Grid). Agregado 2026-10-10: primary-soft no se distinguía sobre blanco
--color-primary-border: #B9D8FF   → solo bordes (hover de inputs/botones); no como fondo
```

**Texto**
```
--color-text-primary:   #111827
--color-text-secondary: #475569
--color-text-tertiary:  #64748B   → 2026-12-17: oscurecido desde #94A3B8 (2,56:1 sobre blanco, no llegaba a AA)
--color-text-disabled:  #CBD5E1
```
Contraste de `text-tertiary` (#64748B, calculado): 4,76:1 sobre `bg-surface` y 4,55:1 sobre `bg-surface-soft` → pasa AA. Sobre `bg-muted` (4,23:1) y sobre el canvas `bg-app` (3,87:1) **no** pasa para texto: ahí se usa `text-secondary`. `text-disabled` queda fuera de AA a propósito (WCAG exime los controles deshabilitados).

**Bordes**
```
--color-border-light:  #E5EAF1   → divisores, bordes de cards y dropdowns
--color-border-medium: #D7DEE8   → bordes de inputs y botones
--color-border-focus:  #0064C8   → igual que primary (2026-12-17)
```

**Estados**
```
--color-success: #22C55E / --color-success-soft: #DCFCE7   → success solo para íconos, flechas y puntos (con texto blanco da 2,28:1)
--color-success-strong: #15803D → fondo verde lleno con texto blanco (botón de guardar income, segmento Income). Agregado 2026-12-17: 5,02:1
--color-success-text: #166534   → texto verde sobre blanco y hover de success-strong. Agregado 2026-12-17: 7,13:1 (simétrico a danger-text)
--color-danger:  #EF4444 / --color-danger-soft:  #FEE2E2
--color-danger-text: #B91C1C   → texto de error sobre blanco (validación de campos). Agregado 2026-12-08: #EF4444 sobre blanco da 3.8:1, por debajo de AA para texto; este da 6.5:1. Sobre danger-soft da 5,3:1
--color-danger-strong: #DC2626 → fondo del botón destructivo sólido (confirmación de borrado). Agregado 2026-12-17: texto blanco 4,83:1; hover con danger-text (6,47:1)
--color-danger-border: #FECACA → solo bordes del botón destructivo con contorno. Agregado 2026-12-17
--color-warning: #F59E0B / --color-warning-soft: #FEF3C7
```

**Categorías — paleta fija**
```
Food:          --color-cat-food: #F43F5E          / soft: #FFE4EA
Transport:     --color-cat-transport: #3B82F6     / soft: #DBEAFE
Home:          --color-cat-home: #10B981          / soft: #D1FAE5
Subscriptions: --color-cat-subscriptions: #8B5CF6 / soft: #EDE9FE
Entertainment: --color-cat-entertainment: #F59E0B / soft: #FEF3C7
Health:        --color-cat-health: #14B8A6        / soft: #CCFBF1
Other:         --color-cat-other: #64748B         / soft: #E2E8F0
```
Las categorías del usuario guardan su propio `color` e `icon` en la base de datos, así que **el badge no usa esta paleta**: deriva los tonos del color guardado (ver CategoryBadge). Esta paleta queda para colores por defecto/sugeridos y para gráficos de categorías fijas.

**Paleta del selector de color de categoría** *(decidido 2026-11-02)*: **10 colores** — los 7 de arriba más **fucsia `#D946EF`, lima `#84CC16` y marrón `#92400E`**, elegidos por huecos de matiz y de luminosidad respecto de los existentes. Cada uno lleva su nombre como etiqueta accesible (rose, blue, emerald, violet, amber, teal, slate, fuchsia, lime, brown). Pendiente: probar el contraste del lima en `CategoryBadge` y `CategoryAvatar` (si no alcanza, reemplazarlo por un naranja `#F97316`) y agregar los tres nuevos al `@theme` con su `-soft`. La lista vive como pares **nombre + hex** (el nombre es la etiqueta accesible de cada círculo) dentro de `CategoryQuickCreate` por ahora. Sin hex personalizado en esta versión.

## Sombras (muy sutiles, nunca duras/negras)
```
--shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04)   → cards, controles sueltos sobre el canvas, inputs, botones con borde
--shadow-sm: 0 4px 12px rgba(15, 23, 42, 0.06)  → logo; segmento seleccionado
--shadow-md: 0 12px 28px rgba(15, 23, 42, 0.10) → dropdowns/popovers
--shadow-lg: 0 24px 60px rgba(15, 23, 42, 0.16) → modals/bottom sheets
```
**Profundidad "plano suave"** *(decidido 2026-12-17, exploración de diseño D4 + D9; reemplaza la regla de 2026-10-10 que subía las cards a `shadow-sm`)*: lo que vive **sobre el canvas** (cards, sidebar, panel, controles sueltos) se separa con el contraste canvas/superficie + `border-border-light` + `shadow-xs`. Solo **las capas que flotan** (dropdowns, modals, bottom sheets, toasts) llevan sombra marcada (`shadow-md`/`shadow-lg`). Los botones llenos (primario, destructivo sólido) **no llevan sombra**: el color ya los destaca. Los valores de `--shadow-*` no cambian y **no se agregan niveles nuevos**. Se mantiene el tinte frío `rgba(15, 23, 42, …)`.

## Radios
Reemplazan la escala por defecto de Tailwind — **`rounded-xl` es 24px, no 12px**.
```
--radius-sm: 0.5rem  (8px)  → rounded-sm
--radius-md: 0.75rem (12px) → rounded-md   → inputs, botones, logo
--radius-lg: 1rem    (16px) → rounded-lg   → cards, formularios, category badge
--radius-xl: 1.5rem  (24px) → rounded-xl   → modals, bottom sheets (24px 24px 0 0)
pills: rounded-full (default de Tailwind, no es token)
```
Valores fuera de escala usados a propósito:
- `rounded-[0.875rem]` (14px) → contenedor de dropdown.
- `rounded-[0.625rem]` (10px) → items de lista de 44px (items de dropdown, items del sidebar).

## Tipografía
Font stack (`--font-sans`): `-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", "Segoe UI", sans-serif`.

Escala desktop (reemplaza la de Tailwind; `text-md` y `text-label` son agregados):
```
text-xs 12 / text-label 13 / text-sm 14 / text-md 15 / text-base 16 / text-lg 18 / text-xl 22 / text-amount 24 / text-2xl 28 / text-3xl 34
```
`--text-label: 0.8125rem` *(agregado 2026-12-17, D5)*: reemplaza los `text-[13px]` sueltos. Sin `--line-height` propio, igual que antes (hereda el del contenedor).
`--text-amount: 1.5rem` *(agregado 2026-12-17, extensión de D5 al resto de la app)*: reemplaza los `text-[24px]` de los montos (summary cards, panel de detalle, vistas previas). Tampoco lleva `--line-height`; los montos siguen con `leading-tight`.

Uso:
- Labels de formulario, subtítulos, términos de `<dl>`, mensajes de error de formulario: 13px → `text-label text-text-secondary`
- Inputs, items de lista, navegación: 14px → `text-sm`
- Mes seleccionado como título de página *(2026-12-17, critique F11)*: 22px `font-semibold` → `text-xl` (reemplaza el valor de 15px del selector con forma de input)
- Tabla: 13px
- Título de card 14px (`text-sm font-semibold`; 2026-12-17: el código ya usaba 14 y se alinea el documento), monto de card 24px (`text-amount`), **monto principal 28px** (`text-2xl`; el Net de la banda del mes, 2026-12-17 F3), título de sección 18-22px, título de modal 20-22px.
- **Mínimo 12px (`text-xs`) también en desktop**, incluso con la raíz fluida en 14px: `--text-xs` y `--text-label` tienen piso `max(…, 12px)` (ver "Escalabilidad responsive"). No hay texto de 11px (2026-12-17: la pastilla de moneda de 11px se quitó).

Escala mobile: label 12 / body 14 / input 14 / title 20 / amount 24 / large-amount 28. No bajar de 12px.

## Espaciado (escala de 4px)
`--spacing: 0.25rem` está fijado en el `@theme`, así que las utilidades de Tailwind siguen la escala: `p-1` = 4px … `p-10` = 40px.

Reglas: label→input 6px (`gap-1.5`); padding horizontal de input 12px (`px-3`); padding card 16-20px (`p-4`/`p-5`); separación entre cards 12-16px; separación entre controles de una misma barra 8px (`gap-2`); padding modal desktop 24px; padding bottom sheet mobile 20px.

## Estados de interacción
Regla común para todo elemento interactivo (navegación, opciones de lista, botones de ícono, inputs):

| Estado | Estilo |
|---|---|
| Normal | texto/ícono `text-text-secondary` (opciones de dropdown: `text-text-primary`) |
| Hover | fondo `bg-bg-hover` + `text-primary`. En controles con borde: `border-primary-border` |
| Seleccionado | `bg-primary-selected` + `text-primary` + `font-semibold` (+ check de 16px en dropdowns) |
| Abierto (dropdown) | borde `border-border-focus` |
| Foco de teclado | Con borde: `border-border-focus` + `ring-4 ring-primary/12`. Sin borde que cambie: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2` (ver "Foco accesible") |
| Foco dentro de un input | el ícono que lo acompaña pasa a `text-primary` (`group` + `group-focus-within:text-primary`) |
| Deshabilitado | `text-text-disabled`, sin hover, `cursor-default` |

`ring-primary/12` es un halo decorativo: al 12% da 1,19:1 y **no sirve solo como indicador de foco**.

**Foco accesible** *(decidido 2026-12-17, AA / WCAG 1.4.11, el indicador necesita 3:1)*:
- **Controles con borde que cambia al enfocar** (inputs, selects, búsqueda, selector de mes, menú de usuario): borde `border-primary`/`border-border-focus` (5,74:1) + el halo `ring-4 ring-primary/12` como adorno.
- **Todo lo demás** (botones llenos, secundarios, de ícono, chips, items de navegación, segmentos): anillo sólido `focus-visible:ring-2 focus-visible:ring-offset-2` del tono del elemento: `ring-primary`, `ring-danger-strong` (4,83:1) o `ring-success-strong` (5,02:1).

**Contraste AA en todo el diseño** *(decidido 2026-12-17)*: texto ≥ 4,5:1 contra su fondo (3:1 solo desde 24px, o 18,66px en negrita); indicadores de foco, bordes de controles que marcan estado y gráficos que informan ≥ 3:1. Exentos: deshabilitados y decoración con `aria-hidden` (íconos junto a un título, flechas cuyo texto ya dice lo mismo). Combinación nueva → se calcula antes de usarla y se anota el valor junto al token.

Nombres, roles, manejo del foco y anuncios: ver "Accesibilidad".

## Accesibilidad *(reglas definidas 2026-12-18; la app todavía no las cumple todas: pendientes en el roadmap, Feature B.7)*
GastoPro se tiene que poder usar completa **sin mouse** y **sin ver la pantalla**. Objetivo: WCAG 2.2 AA. El contraste y el estilo del foco están en "Estados de interacción"; acá va el comportamiento.

**Sin mouse**
1. **Todo lo que se hace con click se hace también con teclado.** Las acciones son `<button>` o `<a>`, no un `<div>` con `(click)`.
2. **El foco siempre se ve y sigue el orden visual.** Nada de `tabindex` mayor que 0.
3. **Al abrir algo (diálogo, panel, menú, lista), el foco entra; al cerrarlo, vuelve a lo que lo abrió.** Si ese elemento ya no existe (por ejemplo, la fila borrada), va al contenedor más cercano. Nunca se pierde.
   - Excepción: en un combobox el foco se queda en el disparador y la opción activa se indica con `aria-activedescendant`.
4. **Escape cierra lo último que se abrió**, y solo eso: una lista dentro de un diálogo no cierra el diálogo.
5. **Listas y menús se recorren con flechas**, con Home/End para los extremos. La opción activa siempre queda a la vista (`scrollIntoView` con `block: 'nearest'`).
6. **El primer Tab ofrece "Skip to content"**, visible solo con foco, que lleva al `<main>`.

**Sin ver la pantalla**
7. **Todo tiene nombre.**
   - Cada ruta, su propio título de página.
   - Las zonas de la página, `aria-label` o `aria-labelledby`.
   - Los botones sin texto, `aria-label`. El item de navegación activo, `aria-current="page"`.
   - Las opciones de color, el nombre del color y no el hex.
8. **Nada se comunica solo con color, ícono o posición.** Los íconos decorativos van con `aria-hidden="true"` y el dato va también en texto (`sr-only` si no se ve).
9. **Todo cambio se anuncia:** guardado, borrado, error, carga y cambio de mes. Lo informativo con `aria-live="polite"`; los errores con `role="alert"`. No se anuncia lo que cambia con cada tecla (la vista previa).
10. **Cada error de formulario está unido a su campo** con `aria-invalid` y `aria-describedby`. Si el envío falla por validación, el foco va al primer campo con error.

**Patrones**
- **Listbox / combobox:** `role="listbox"`, `role="option"` + `aria-selected`. El `(click)` de cada opción es solo para el mouse: el teclado se maneja en el elemento que tiene el foco.
- **Menú:** `role="menu"` + `menuitem` / `menuitemcheckbox`, con flechas.
- **Diálogo:** CDK Dialog con `ariaLabelledBy`; las confirmaciones, `role="alertdialog"` y foco inicial en Cancel.

**Cómo se revisa:** recorrer la pantalla solo con teclado y después con un lector de pantalla (NVDA en Windows). El linter mira cada elemento por separado: no detecta foco perdido ni cambios sin anunciar.

## Feedback y tiempos *(propuesta 2026-12-18; a futuro, nada implementado: pendientes en el roadmap, Feature B.8)*
Cómo se tiene que **sentir** la app al usarla. GastoPro es de uso diario: cada respuesta tiene que seguir siendo cómoda la vez número cien.

**1. Percepción entre sentidos (cross-modal): lo que se toca, responde**
- **Estado "presionado"** en todo botón: se achica a 97-98% y se oscurece un paso, en unos 100 ms; al soltar vuelve. Un control deshabilitado no responde.
- **Tres respuestas en toda la app**, siempre con el mismo significado: **toque** (apretar), **éxito** (guardado) y **advertencia** (borrar, error).
- Cada una puede sumar sonido y vibración **solo en la app mobile** (roadmap L.1.1), con el sonido apagado por defecto. En la web, solo la parte visual.

**2. Habituación: lo que se repite igual se deja de ver**
- Confirmación solo para lo que no se puede deshacer (borrar). Lo demás se hace y se avisa después.
- El énfasis fuerte (rojo, modal, animación) se reserva para lo poco frecuente.

**3. Progresión predecible: se sabe qué viene y la app se adelanta**
- Después de cada acción se ve dónde quedó el resultado (por ejemplo, la fila nueva se resalta un momento).
- Al cargar no salta nada: el contenido que viene ocupa su lugar desde el principio.
- Los formularios proponen el valor más probable, siempre visible y editable.

**4. Tiempo ocupado: nunca una pantalla vacía**

| Espera | Qué se muestra |
|---|---|
| Menos de 0,4 s | Nada, para que no parpadee |
| Desde 0,4 s | Qué se está cargando: "Loading November…" |
| Desde 3 s | "Still working on it…" |
| Desde 8 s | "This is taking longer than usual", con "Try again" |

- El mensaje cambia según el tiempo que pasó, no al azar: las frases rotativas cansan. Siempre dice la verdad y nunca se demora una respuesta para mostrarlo.
- "Try again" solo al leer datos. Al guardar no se ofrece mientras el pedido sigue en curso: podría duplicar el gasto.

**5. Ley de Hick: menos opciones a la vez**
- Una sola acción principal por pantalla o diálogo.
- Lo secundario (crear una cuenta o una categoría) no compite con los campos. **Por decidir:** llevar "+ Create X" al final de la lista. Esa ubicación se descartó el 2026-11-01, cuando abría un submenú lateral; ahora abriría el mismo formulario en la columna derecha. Mientras no se decida, vale el pill junto al label (ver "Botones").
- En listas largas, primero lo más usado.

**Movimiento:** 100-150 ms para respuestas y 150-300 ms para cambios de estado; la salida, más rápida que la entrada; sin rebotes. Con `prefers-reduced-motion` se saca el cambio de tamaño y queda el de color. Los anuncios para lectores de pantalla siguen la regla 9 de "Accesibilidad".

## Botones
- **Primario** (Add Expense, Create Expense, Create Category): `h-11 rounded-md bg-primary px-4 text-sm font-semibold text-white hover:bg-primary-hover`, sin sombra (2026-12-17: se quitó `shadow-[0_6px_16px_rgba(10,132,255,0.22)]`, ver "Sombras"). Deshabilitado (ej. mientras guarda): `disabled:cursor-default disabled:opacity-60 disabled:hover:bg-primary`, y el texto cambia a la acción en curso ("Saving..."). Con ícono (ej. Add Expense): `flex items-center gap-2`, ícono de 20px con `currentColor` a la izquierda del texto; foco `focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/12`.
- **Secundario** (Cancel, Edit, Duplicate, Export) *(implementado; documento alineado con el código 2026-12-17)*: `rounded-md border border-border-medium bg-bg-surface px-4 text-sm text-text-primary hover:border-primary-border hover:bg-bg-hover`, foco `focus-visible:ring-4 focus-visible:ring-primary/12`. Dos alturas según con quién va:
  - Junto a un primario (pie de formularios y diálogos): `h-11 font-semibold`, igual que el primario.
  - En la barra de acciones del panel de detalle (con el destructivo): `h-10 font-medium`.
- **Destructivo** *(tokens 2026-12-17, D1 + D2)*:
  - **Con contorno** (Delete en el panel de detalle; acción que todavía pide confirmación): `h-10 rounded-md border border-danger-border bg-bg-surface px-4 text-sm font-medium text-danger-text hover:bg-danger-soft`, foco `focus-visible:ring-4 focus-visible:ring-danger/20`. Texto `danger-text` (6,47:1 sobre blanco, 5,3:1 sobre `danger-soft`); antes era `#EF4444` sobre `#FFF5F5` (3,52:1, no pasaba AA).
  - **Sólido** (confirmación final del borrado en `ConfirmDialog`): `h-11 rounded-md bg-danger-strong px-5 text-sm font-semibold text-white hover:bg-danger-text`, sin sombra.
- **Primario de income** (Save Income) *(2026-12-17)*: como el primario, pero `bg-success-strong hover:bg-success-text` y foco `ring-success/20`. Antes `bg-success` + `hover:opacity-90` (2,28:1, no pasaba AA).
- **Link / acción de texto**: `text-sm font-medium text-primary hover:text-primary-hover hover:underline`.
- **Acción de creación de campo ("+ Create X")** *(implementado 2026-11-02; con `aria-pressed`, `label for`/`id`)*: pill a la derecha del label del campo, en la misma fila. `inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary-selected`, ícono `plus` 16px. Reemplaza al link "Create New X".
- **Botón de ícono**: `h-10 w-10`, mismo borde/radio/sombra que un input, ícono de 16px. Dos o más relacionados se agrupan en un **segmented control** (ver Shell).

## Inputs
```
h-10 rounded-md border border-border-medium bg-bg-surface px-3 text-sm text-text-primary
focus:border-primary focus:ring-4 focus:ring-primary/12 focus:outline-none
placeholder:text-text-tertiary
```
Mismo estilo para `<input>` y `<select>`.

**Input con ícono** (ej. búsqueda): el borde, la sombra y el foco van en un `<label>` contenedor (`group … focus-within:border-border-focus focus-within:ring-4 focus-within:ring-primary/12`), con el ícono de 20px a la izquierda (`gap-3`) y el `<input>` sin borde ni outline (`bg-transparent outline-none`). Al ser `<label>`, el click en cualquier parte enfoca el campo. En `type="search"` se oculta la "×" nativa (`[&::-webkit-search-cancel-button]:appearance-none`).

## Superficies y composición *(agregado 2026-10-10)*
Estética "soft dashboard" inspirada en Apple HIG/macOS. Hay un **canvas** gris azulado y, encima, **superficies** blancas. *(2026-12-17: profundidad "plano suave"; las superficies se separan por contraste y borde, con `shadow-xs` apenas visible. Ver "Sombras".)*

**Principios**
1. **Canvas** (`bg-bg-app`, `#E4E8EE`): gris evidente, ligeramente azulado, frío y limpio; más oscuro que el valor original. Ni blanco puro, ni oscuro, ni saturado. El layout deja `p-4` de canvas alrededor de las superficies y `gap-4` entre ellas.
2. **Un card por bloque padre.** Los hijos se acoplan al padre y **no son cards propias**: dentro de una card se separan con divisores (`border-border-light`) o con fondo `bg-bg-surface-soft`, nunca con otra card con sombra. Regla práctica: una sombra por rama del árbol.
3. **Padres (son card):** tabla de gastos, contenedores de gráficos, formularios, summary cards, panel de detalle, drawers, modals y sidebar. **Hijos (no son card):** filas, campos, items de lista, segmentos.
   **Controles sueltos sobre el canvas** (búsqueda y filtro de mes de la topbar): no van dentro de una card; cada uno es su propia card compacta (ver tabla).
4. **Profundidad sutil (plano suave):** contraste entre canvas y superficie + borde `border-light` + `shadow-xs`. La sombra marcada queda para lo que flota (dropdowns, modals). Sin sombras pesadas ni contraste excesivo; no todo debe mezclarse con el fondo.
5. **Color:** el azul se reserva para acción primaria, foco, selección y elementos activos. Los colores de categoría son acentos, no fondos grandes saturados.
6. **Todo por tokens.** Ningún hex suelto en templates (ver "Cómo se usan los tokens").

**Superficies**

| Superficie | Fondo | Radio | Sombra | Padding |
|---|---|---|---|---|
| Card padre de contenido (tabla, formulario, gráfico) | `bg-bg-surface` | `rounded-lg` (16px) | `shadow-xs` | `p-5` |
| Card padre de barra (sidebar) | `bg-bg-surface` | `rounded-lg` (16px) | `shadow-xs` | `p-4` |
| Control suelto sobre el canvas (búsqueda, filtro de mes) | `bg-bg-surface` + `border-border-light` | `rounded-md` (12px) | `shadow-xs` | el del control (`h-10 px-3`) |
| Fondo secundario dentro de una card | `bg-bg-surface-soft` | `rounded-md` | — | `p-4` |
| Panel de detalle / drawer *(2026-11-09: igual que las demás cards, ver "Expense Detail como card")* | `bg-bg-surface`, separado del canvas con margen | `rounded-lg` (16px) | `shadow-xs` | `p-5` |
| Dropdown / popover | `bg-bg-surface` | `rounded-[0.875rem]` | `shadow-md` | `p-1.5` |
| Modal / bottom sheet | `bg-bg-surface` | `rounded-xl` | `shadow-lg` | `p-6` desktop / `p-5` mobile |

Separación entre cards: `gap-4` (16px). Cada superficie lleva `border border-border-light`; el fondo secundario no lleva borde ni sombra.

**Contraste:** se evalúa componente por componente durante el desarrollo; se consulta cuando haga falta (inputs, bordes de controles).

**Modo oscuro (B.5):** ver la sección "Tema oscuro".

## Tema oscuro *(B.5; paleta definida 2026-12-17; selector y tokens implementados, sin verificar en pantalla)*
Tema **sutil con superficies violeta/púrpura**, no un cambio de blanco a negro. Mismo lenguaje que el claro: canvas + superficies con borde. En oscuro **la elevación se marca con superficies más claras y bordes**; las sombras casi no se ven y quedan solo para separar lo que flota. **Mismos nombres de token:** el tema oscuro solo redefine valores; nada de hex sueltos ni `if (dark)` en los componentes. El azul de acción sigue reservado para acción primaria, foco, selección y activo.

**Cómo se aplica:** `data-theme="dark"` o `"light"` en `<html>`. Los valores oscuros redefinen las variables en un bloque `[data-theme="dark"]` de `styles.css` (fuera del `@theme`, después de él), con `color-scheme: dark` para los controles nativos. Para clases puntuales existe la variante `dark:` (`@custom-variant dark`). Tema inicial: el guardado en `localStorage` (`theme`) o, si no hay, el del sistema (`prefers-color-scheme`); un script en `index.html` pone el atributo antes de que arranque Angular, así no parpadea el claro. **Estado en Angular:** el servicio `Theme` (`shared/theme/theme.ts`) expone `theme()` (`'light' | 'dark'`, solo lectura), `isDark()` y `toggle()`; arranca leyendo el atributo que puso el script y es el único que lo cambia (con `localStorage` en try/catch). Los componentes no preguntan por el tema: los colores salen de los tokens. La excepción son los gráficos (AG Charts dibuja en canvas y necesita valores en JS): leen los tokens con `getComputedStyle` cuando cambia `theme()`.

### Cambio de tema
*(2026-12-19, pedido del usuario)* Fundido de **200 ms** de toda la página, con `document.startViewTransition` en `ThemeService`: incluye los gráficos, que una transición de CSS no alcanza porque se dibujan en canvas. Solo cambian los colores, así que se mantiene con `prefers-reduced-motion` (ver "Movimiento"). Si el navegador no tiene esa función, cambia de golpe.

### Tokens
| Token | Claro | Oscuro | Contraste (oscuro) |
|---|---|---|---|
| `bg-app` (canvas) | `#E4E8EE` | `#15131F` | |
| `bg-surface` (cards, sidebar, modales) | `#FFFFFF` | `#1E1B2E` | contra canvas 1,09:1 a propósito: el borde hace el trabajo |
| `bg-surface-soft` | `#F8FAFC` | `#252238` | |
| `bg-muted` | `#EEF2F7` | `#2B2840` | |
| `bg-hover` | `#F1F6FF` | `#2A2742` | |
| `primary` (relleno, texto blanco) | `#0064C8` | `#1A73D9` | blanco 4,67:1; contra surface 3,59:1 |
| `primary-hover` | `#0055B3` | `#1668C4` | blanco 5,51:1 |
| `primary-text` **(nuevo)** | `#0064C8` (= `primary`) | `#4DA3FF` | surface 6,39 · selected 4,81 · soft 5,45:1 |
| `primary-soft` | `#E8F2FF` | `#1B2A47` | |
| `primary-selected` | `#D6E9FF` | `#1B3359` | |
| `primary-border` | `#B9D8FF` | `#2F5C99` | |
| `border-focus` | `#0064C8` | `#4DA3FF` | surface 6,39 · canvas 6,99:1 |
| `text-primary` | `#111827` | `#F2F1F8` | surface 14,95 · selected 11,24:1 |
| `text-secondary` | `#475569` | `#B8B4CE` | surface 8,36 · selected 6,28:1 |
| `text-tertiary` | `#64748B` | `#9994B4` | surface 5,79 · soft 5,31 · hover 4,94 · muted 4,90:1 (selected 4,36: no usar ahí) |
| `text-disabled` | `#CBD5E1` | `#5E5A7A` | 2,57:1 (deshabilitado, exento) |
| `border-light` | `#E5EAF1` | `#2E2B45` | divisores y bordes de cards |
| `border-medium` | `#D7DEE8` | `#433F63` | 1,70:1 contra surface (en claro 1,35:1) |
| `success` | `#22C55E` | `#4ADE80` | 9,63:1 |
| `success-soft` | `#DCFCE7` | `#14301F` | text-primary encima 12,71:1 |
| `success-strong` (relleno income) | `#15803D` | `#15803D` | blanco 5,02:1 |
| `success-text` (hover income) | `#166534` | `#166534` | blanco 7,13:1 |
| `danger` | `#EF4444` | `#F87171` | 6,07:1 |
| `danger-soft` | `#FEE2E2` | `#3A1A22` | danger-text encima 8,19:1 |
| `danger-text` | `#B91C1C` | `#FCA5A5` | 8,84:1 |
| `danger-strong` (relleno destructivo) | `#DC2626` | `#DC2626` | blanco 4,83:1 |
| `danger-border` | `#FECACA` | `#7F2A35` | |
| `warning` | `#F59E0B` | `#FBBF24` | 10,05:1 |
| `warning-soft` | `#FEF3C7` | `#3A2E12` | text-primary encima 11,85:1 |
| `chart-bar` (barras de los gráficos) | `primary` 70% + `bg-surface` | `primary-text` 60% + `bg-surface` | surface 3,16:1 |
| `chart-bar-strong` (la barra más alta) | `primary` | `primary-text` | surface 6,39:1 |

`--color-cat-*` no tienen versión oscura todavía: ningún template los usa (los colores de categoría salen de la base). Quedan reservados para los gráficos de categorías (ver "Categorías — paleta fija"); su versión oscura se define al construirlos.

**`primary-text` (nuevo token):** en claro vale lo mismo que `primary`; en oscuro el relleno y el texto azul se separan, porque ningún azul sirve para las dos cosas sobre fondo oscuro. Todo texto o ícono azul (links, ítem seleccionado, hover de navegación, "+ Create X") usa `text-primary-text`; los rellenos, bordes y anillos siguen en `primary`.

### Categorías (badge, avatar, pastillas)
El color guardado es para claro; el tono oscuro **se calcula, sin tocar la base**:
- fondo: `color-mix(in srgb, <color> 20%, <bg-surface>)`
- texto e ícono: `color-mix(in srgb, <color> 60%, white 40%)`

**Mecanismo:** `color-calculation.ts` no sabe del tema: devuelve `color-mix(in srgb, <color> var(--cat-fg-amount), var(--cat-fg-mix))` y lo mismo con `--cat-bg-*`. Las cuatro variables valen `15%`/`white` y `55%`/`black` en claro, y `20%`/`bg-surface` y `60%`/`white` en oscuro; el navegador recalcula al cambiar el tema.
Peor caso de la paleta: marrón `#92400E`, 5,08:1; el resto entre 5,85 y 7,47:1; el gris por defecto `#768BAD`, 6,41:1. Es mezcla con blanco (no ajuste de luminosidad) porque la paleta es fija; si se permite un hex propio, pasar a OKLCH con piso de luminosidad.

### Sombras y overlay
`xs 0 1px 2px rgba(0,0,0,.30)` · `sm 0 4px 12px rgba(0,0,0,.35)` · `md 0 12px 28px rgba(0,0,0,.45)` · `lg 0 24px 60px rgba(0,0,0,.55)`. Overlay de modales: `rgba(5,4,12,.60)` + blur 8px.
**Mecanismo:** Tailwind compila los valores de sombra en cada utilidad, así que no alcanza con redefinir `--shadow-*`. Pero la utilidad lee el color de `--tw-shadow-color`: en oscuro, `[data-theme="dark"] .shadow-xs { --tw-shadow-color: rgb(0 0 0 / .30) }` (y así sm, md, lg) cambia solo el color; tamaño y desenfoque quedan los del claro.
**Overlay:** los diálogos (CDK Dialog) usan la clase por defecto del overlay, `cdk-overlay-dark-backdrop`; en oscuro se redefine en `styles.css`, sin tocar Angular.
**Hueco del anillo de foco:** `ring-offset-*` pinta el hueco en blanco fijo (`#fff`). En `@layer base`, `* { --tw-ring-offset-color: var(--color-bg-surface) }`: blanco en claro, superficie en oscuro. Sobre el canvas se usa `ring-offset-bg-app` explícito (capa de utilidades, le gana).

### Fuera del `@theme`
- **AG Grid:** el tema lee los tokens como `var(--color-…)` (AG Grid pasa el texto tal cual al CSS), así la grilla cambia sola: backgroundColor `bg-surface`, chromeBackgroundColor `bg-surface-soft`, borderColor `border-light`, rowHoverColor `bg-hover`, selectedRowBackgroundColor `primary-selected`, foregroundColor `text-primary`. En oscuro quedan `#1E1B2E`, `#252238`, `#2E2B45`, `#2A2742`, `#1B3359` y `#F2F1F8`.
- **Banda del mes:** sin fondos internos; íconos de income `success`, de expenses `danger` y de Net `primary-text`. Sin tiles.
- **Gráficos (AG Charts):** barras `chart-bar` y `chart-bar-strong` (ver "Charts"), líneas de grilla `#2E2B45`, tooltip `#2A2742` con borde `#433F63`, área de línea de `rgba(77,163,255,.28)` a `rgba(77,163,255,.02)`, centro del donut en `text-primary`.
- **Tab bar mobile:** `rgba(30,27,46,.92)` con blur, borde superior `#2E2B45`.
- **Botón de Google** *(verificado 2026-12-17)*: Google lo dibuja en un iframe; con la página en `color-scheme: dark` el navegador le pinta un fondo blanco opaco alrededor. El contenedor lleva `scheme-light` (`color-scheme: light`) y el recuadro desaparece; el botón `filled_blue` se ve bien sobre el fondo oscuro, no hace falta cambiar de tema.

## Cards y formularios
Una card padre sigue la tabla de "Superficies y composición": `rounded-lg border border-border-light bg-bg-surface p-5 shadow-xs`. Un formulario anidado dentro de otro (ej. creación rápida) es hijo: `rounded-md bg-bg-surface-soft p-4`, sin borde ni sombra. Campos en columna con `gap-3`/`gap-4`; cada campo es `<label class="flex flex-col gap-1.5">` con el texto del label encima. Secciones internas separadas con `border-t border-border-light pt-3`.

**Campos obligatorios** *(regla general desde 2026-12-17; antes solo en el modal Add Expense)*: el label de cada campo **obligatorio según el schema** (`required(...)`) lleva un asterisco después del texto, `<span class="text-danger-text" aria-hidden="true">*</span>` (6,47:1). Los opcionales (ej. Notes) no llevan marca. El asterisco es solo visual: el requisito lo anuncian los lectores de pantalla por el `required` que Signal Forms pone en el control nativo, o por `aria-required` en los controles propios (`CategorySelect`). `ColorSwatchPicker` e `IconGridPicker` lo muestran solos con su input `required`, que llega desde el schema por `[formField]`. Si un campo deja de ser obligatorio, se quita su asterisco junto con el `required(...)`.

## Dropdowns / Popovers

**Estilo** (implementado en el selector de mes):
```
contenedor: absolute top-full mt-2 z-20 rounded-[0.875rem] border border-border-light bg-bg-surface p-1.5 shadow-md max-h-72 overflow-y-auto
item:       h-11 rounded-[0.625rem] px-2.5 text-sm hover:bg-bg-hover
seleccionado: bg-primary-selected text-primary font-semibold + ícono check 16px a la derecha
creación:   text-primary font-semibold, separado con border-t border-border-light
```
Se cierran con click afuera (`host: { '(document:click)': … }`) y con Escape (`(document:keydown.escape)`).

**Dropdown de categoría con `CategoryBadge`** *(implementado 2026-11-02 como `CategorySelect`; informado por el usuario)*: el campo Category muestra la categoría elegida y cada opción como `CategoryBadge`. Un `<select>` nativo no puede mostrar íconos ni colores, así que es un **control propio**:
- Implementa la interfaz de control de Signal Forms (`FormValueControl<string>`), para usarse con `[formField]` como un input.
- Patrón listbox: disparador con `aria-haspopup="listbox"` y `aria-expanded`; lista `role="listbox"`, opciones `role="option"` + `aria-selected`. Teclado: flechas, Enter, Escape; el foco vuelve al disparador al cerrar.
- Disparador con forma de input y lista con el estilo de arriba (igual que el selector de mes). Posicionado con `@angular/cdk/overlay` para que no lo corte el `overflow` del modal.
- Genérico (opciones + template por opción), para reutilizarlo después en Account, Paid To y Payment Method.

**Lista corta: las 4 más usadas + "Show all"** *(propuesta 2026-12-18, pedida por el usuario; a futuro, sin implementar: roadmap US F.2.3)*. El dropdown abre con pocas opciones, para decidir rápido (ver "Feedback y tiempos", ley de Hick):
```
Food            ✓
Transport
Home
Health
─────────────────
Show all (12)   ⌄
```
- **Dónde:** Category, Paid To, Account y Payment Method (gastos) y Account (ingresos). **No** en Currency (son 2 opciones) ni en el selector de mes (se busca por fecha, no por uso).
- **Con 5 opciones o menos se muestran todas**, sin "Show all": ocuparía el mismo lugar que la opción que esconde.
- **Más usadas:** por cantidad de usos en los últimos 3 meses; si empatan, la usada más recientemente. Si no alcanzan 4 con uso, se completa por orden alfabético. El orden no cambia mientras la lista está abierta.
- **La opción elegida siempre se ve:** si no está entre las 4, ocupa el cuarto lugar.
- **"Show all (N)"** agranda la misma lista, sin cerrarla ni elegir nada: las 4 quedan donde estaban y abajo sigue el resto, en orden alfabético y con scroll. Al volver a abrir, empieza corta otra vez.
- **Teclado:** se llega con las flechas como a una opción más. Enter o Espacio la agrandan y la opción activa pasa a la primera nueva.
- **Estilo:** `text-primary-text font-semibold`, separada con `border-t border-border-light`, con chevron de 16px.
- Un `<select>` nativo no puede hacer esto: necesita el control propio y genérico de arriba.

**Creación de entidades: ya no hay submenú dentro del dropdown** *(decidido 2026-11-01)*. El patrón anterior (acción "+ New X" al final del dropdown con submenú lateral) queda descartado. La creación se hace en la **columna derecha del modal** (ver "Modal Add Expense"), con el formulario de cada entidad (sin marco compartido), abierta desde la acción "+ Create X" junto al label del campo. Se mantienen:
- Regla UX: **"Primero seleccionar. Crear solo si no existe."**
- La entidad recién creada queda **autoseleccionada**.

> **Estado actual (provisorio):** el formulario de gastos usa `<select>` nativos con un link "Create New X" arriba que despliega un formulario rápido como bloque hijo `bg-bg-surface-soft`, dentro del mismo `<form>`. Se reemplaza por el patrón de "Modal Add Expense".

## Shell

**Layout** (`app.html`) *(actualizado 2026-11-09, ver "Layout de tres columnas")*: grid `h-dvh min-h-216 overflow-hidden p-4` sobre el canvas, con columnas sidebar | contenido | Expense Detail y filas topbar | contenido.
- Columnas `auto minmax(0,1fr) 0rem`; la tercera pasa a `25rem` cuando el host `<app-expense-detail-panel>` tiene contenido (`has-[>app-expense-detail-panel:not(:empty)]`), sin un signal en `App`. Transición de `grid-template-columns` de 250 ms, desactivada con `motion-reduce`.
- Sin separación entre columnas (una columna de 0 igual sumaría el espacio): la sidebar lleva `mr-4` y el panel `pl-4`. Entre filas, `gap-y-4`.
- La sidebar ocupa las dos filas; la topbar abarca contenido y panel; el panel arranca debajo de la topbar, con ancho fijo `w-100` para no comprimirse durante la animación.
- `<main class="flex min-h-0 min-w-0 flex-col gap-4">` contiene la banda del mes y la grilla.
- Alto mínimo `min-h-216` (54rem) *(2026-12-18; antes `min-h-180`)*: con la fila de gráficos, por debajo de eso la grilla se quedaba sin filas. Alcanza para casi 4 filas y en 1366×768 no hace falta scroll de página.
- Provisorio: el ancho del panel (25rem con el `pl-4`).

**Sidebar**: card flotante de barra, `h-full w-64 rounded-lg border border-border-light bg-bg-surface p-4 shadow-xs`. El host (`<app-sidebar>`) lleva `min-h-0` y toma el alto de la fila del grid; ya no es `sticky`, porque la página no scrollea. Pendiente: sidebar colapsable (B.2.3).
- Logo: cuadrado `h-10 w-10 rounded-md bg-primary text-white shadow-sm` con ícono de 20px; nombre `text-base font-semibold`, subtítulo `text-xs text-text-tertiary`; separado del menú con `border-b border-border-medium` (más oscuro que los divisores normales para marcar el encabezado de la app).
- Item de navegación: `h-11 rounded-[0.625rem] px-3 gap-3 text-sm`, ícono de 20px, estados según la tabla de Estados de interacción.
- **Solo navegan las secciones que existen** *(decidido 2026-12-17, critique F1)*: cada opción lleva `available` en `sidebar.constants.ts`. Las que todavía no están construidas se muestran **deshabilitadas** (`disabled`, sin hover, nunca seleccionadas ni con `aria-current`), con ícono y texto en `text-text-tertiary` y la palabra "Soon" a la derecha (`ml-auto text-xs text-text-tertiary`). Cuando una sección se construye, se le pone `available: true` y su ruta. Motivo: una navegación que se marca como página actual sin cambiar nada es la seña más clara de una app de plantilla.

**Topbar** *(unificada 2026-12-17, critique F11)*: no es card. Es **una sola fila** `flex items-center gap-4` sobre el canvas: a la **izquierda el mes como título de página** (ver "Selector de mes"), alineado con el borde de la banda que tiene debajo; a la **derecha** (`ml-auto` en la búsqueda) las acciones, cada una con su card compacta: búsqueda (`w-full max-w-sm`, se achica si falta ancho), Add Expense y el menú de usuario. Patrón título a la izquierda, acciones a la derecha. *(Se probó el mes en una fila propia dentro de `<main>` y se descartó el mismo día: dos filas arriba restaban ≈3,5rem a la grilla. También se probó sumar un título "Overview" con el mes al lado y se descartó: el mes queda como único título.)*

**Menú de usuario** *(decidido 2026-12-12, US B.3.6; por construir)*: último control de la topbar, en el extremo derecho. El disparador es **solo el avatar** (foto de Google, o iniciales si no hay), circular, dentro de una card compacta del mismo alto que los demás controles (`h-10`); sin nombre ni chevron, para no sumar ruido visual (criterio Apple: mostrar lo mínimo y llevar lo secundario al menú). Lleva `aria-label` ("Account menu"), `aria-haspopup="menu"` y `aria-expanded`. Abre un dropdown alineado a la derecha, con el estilo de "Dropdowns / Popovers" pero con `shadow-lg` en vez de `shadow-md` (pedido del usuario 2026-12-12: se superpone a la grilla y necesita separarse más): nombre (`text-sm font-medium`, truncado) y email (`text-label text-text-secondary`, truncado) arriba, separador `border-t border-border-light`, y las acciones. *(2026-12-17)* Antes de "Sign out", el ítem **"Dark mode"** (`role="menuitemcheckbox"` con `aria-checked`): ícono `moon` 16px, texto y a la derecha un interruptor decorativo (`aria-hidden`; pista `h-5 w-9 rounded-full`, `bg-border-medium` apagado y `bg-primary` encendido, perilla `h-4 w-4 bg-white`). Cambia el tema al instante y lo guarda (servicio `Theme`). Lugar provisorio, elegido por el usuario "por ahora".

**Selector de mes = título de página** *(2026-12-17, critique F11; reemplaza el trigger con forma de input en la topbar)*: el mes define todo lo que se ve abajo (banda y grilla), así que va **a la izquierda de la topbar**, justo arriba de la banda, y se lee como el título de la página. (Antes estaba a la derecha de la topbar, lejos de los datos.)
- Orden: **flechas anterior/siguiente a la izquierda, después el título** (patrón de calendario). Si fueran a la derecha, se correrían al cambiar el largo del nombre del mes ("May" vs. "September") y el siguiente click caería en otro lugar. `flex items-center gap-3`.
- Trigger dentro de un `<h1>`: botón sin borde ni sombra, `h-10 rounded-md px-2 gap-2`, hover `bg-bg-surface` (blanco sobre el canvas gris); label `text-xl font-semibold text-text-primary` (formato `"October 2023"`), chevron 20px `text-text-secondary` que rota 180° al abrir. Sin ícono de calendario (el título ya dice qué es). Foco: `focus-visible:ring-2 ring-primary ring-offset-2 ring-offset-bg-app` (botón sin borde, ver "Foco accesible").
- Abre el mismo dropdown con los meses (más reciente primero).
- **Teclado** *(2026-12-17, patrón listbox)*: Flecha abajo/arriba en el botón abre la lista; al abrirse, el foco pasa a la lista (`tabindex="-1"`) y la opción activa se anuncia con `aria-activedescendant`. Flechas mueven, Home/End van a los extremos, Enter/Espacio eligen y Escape cierra; en los dos casos el foco vuelve al botón. Tab cierra y sigue. Opción activa: `bg-bg-hover` (o anillo interno `ring-2 ring-inset ring-border-focus` si además es la elegida); el mouse también la mueve.

**Segmented control** (flechas anterior/siguiente): un único contenedor `h-10 rounded-md border border-border-light bg-bg-surface shadow-xs overflow-hidden divide-x divide-border-light` (control suelto); cada segmento `w-10` sin borde propio, ícono 16px. El foco de teclado se muestra en el contenedor (`has-focus-visible:border-border-focus has-focus-visible:ring-4 has-focus-visible:ring-primary/12`). Sobre el canvas gris, a la izquierda del título del mes.

**Búsqueda**: input con ícono (ver Inputs), como control suelto: `border-border-light` en vez de `border-border-medium` (misma `shadow-xs`), ícono `search` 20px, `w-full`. Placeholder y `aria-label` configurables por `input()`.

## Layout de tres columnas y alto de pantalla *(decidido 2026-11-09; implementados el alto fijo, la grilla sin alto fijo y las columnas sidebar | contenido; falta la columna del panel, la transición y la sidebar colapsable)*

**Regla de alto:** la aplicación entera **cabe en el alto del viewport, sin scroll de página**, a partir de **1920×1080** (y en pantallas más grandes). Solo scrollean regiones internas (la grilla, el panel de detalle). En pantallas con menos de 1080 px de alto se acepta el scroll de página, con un alto mínimo del shell para no comprimir el contenido (el valor se define al armar la pantalla real). No se diseña para pantallas más chicas que eso en esta etapa.
- Consecuencia: el shell pasa de `min-h-screen` a un alto fijo al viewport con `overflow-hidden` (y un `min-h` para pantallas chicas). La grilla deja de tener alto fijo (hoy `height: 500px` inline) y crece **con sus filas hasta lo que sobra** de la columna central (ver "Alto de la grilla" en "Tabla / AG Grid"), con scroll vertical interno de AG Grid. Cartas y gráficos con alto propio.
- Verificar siempre a 1920×1080 y, como mínimo de referencia, a 1366×768.

**Estado normal (panel cerrado):** sidebar expandida, contenido central ocupa todo el ancho restante.

**Estado con Expense Detail abierto (se abre al seleccionar un gasto):**
1. Columna 1, sidebar: se minimiza sola a solo íconos (US B.2.3; tooltip y `aria-label` por ítem).
2. Columna 2, contenido central: ocupa el espacio entre ambas columnas laterales; la grilla se adapta sin comprimir las columnas más de la cuenta (`minWidth` por columna, scroll horizontal si hace falta).
3. Columna 3, Expense Detail: aparece a la derecha.
Al cerrar el panel (o limpiar la selección) la sidebar vuelve a expandirse y el contenido recupera el ancho.

**Mecanismo:** CSS Grid con `grid-template-columns` dinámicas (sidebar | central | panel), transición de **200 a 280 ms**, sin superposiciones ni escalado de componentes, y sin animación con `prefers-reduced-motion`. La columna central lleva `min-w-0` (sin eso un grid no deja que se achique por debajo de su contenido). Riesgo a medir con el panel real: animar columnas recalcula el layout en cada fotograma y AG Grid recalcula sus columnas con cada cambio de ancho.

**Expense Detail como card:** no es un panel de borde a borde. Es una card como la sidebar y la grilla: fondo blanco (`bg-bg-surface`), radio, borde y sombra de las demás cards, sobre el canvas gris.
- **Alto:** el mismo que el área de contenido bajo la topbar, es decir, la suma del alto de las cartas, los gráficos y la grilla. El alto lo dicta la columna central: el contenido del panel **no** agranda la fila; si no entra, scrollea por dentro.
- Como la página no scrollea, no hace falta `sticky`.
- Cabecera con el avatar de categoría y el botón de cerrar fija; los campos scrollean (a confirmar al construirlo). `SidePanel` (`shared/`) tiene un slot `[panelHeader]` debajo del título, fuera de la zona que scrollea, para esto.
- Mientras todavía no existan cartas y gráficos (Epic D), el panel tiene el alto de la grilla.

**Topbar:** sigue sobre el canvas (no es card). Con el panel abierto abarca la columna central y la del panel, que arranca debajo (a confirmar al implementar). La compactación de buscador, Add Expense, Filter, selector de mes y bloque de usuario con menos ancho se decide con la pantalla real (US B.3.7), usando *container queries* de Tailwind v4 (`@container`) porque dependen del ancho del contenedor y no de la ventana.

**Mobile:** no aplica este layout (ver sección Mobile).

## Login *(decidido 2026-12-17, critique F2)*
Pantalla de ingreso en `/login`, fuera del shell. **Una sola columna centrada** sobre `bg-bg-surface` (`max-w-160`, contenido alineado a la izquierda): marca arriba, titular, texto y opciones de ingreso. **Sin mockup del producto:** la captura anterior mostraba datos inventados, secciones que no existen y el diseño viejo (contradice "Evidence on Hand" de `PRODUCT.md`). Si se vuelve a mostrar el producto, que sea una **captura real y actual** con datos de ejemplo verosímiles. El párrafo usa `text-wrap: pretty` para no dejar una palabra sola en la última línea.
- *(2026-12-17)* Se volvió a probar la vista previa vieja en dos columnas y se descartó: mostraba otra app (diseño viejo, gráficos y secciones que no existen). Vuelve solo con una captura nueva de la app actual.

## Escalabilidad responsive *(decidido 2026-11-09; escalado fluido con tope implementado 2026-12-17)*

**Objetivo:** que la aplicación se vea bien en monitores de cualquier tipo, con **1920×1080 como base** de diseño y las demás resoluciones como casos que se adaptan, no como pantallas aparte. Todas las medidas son en **píxeles CSS**, no físicos: un monitor 4K con escala de 150 % ofrece 2560×1440, un notebook de 1920×1080 con escala de 125 % ofrece 1536×864, y el zoom del navegador también achica el ancho disponible.

**Escalado fluido con tope** *(2026-12-17)*: en escritorio, el tamaño de **toda** la interfaz sigue al de la ventana "hasta cierto punto". Se logra con un único valor, el `font-size` de la raíz (`html`, en `styles.css`); como tipografía, espaciado, radios, íconos y la grilla están en `rem`, todo escala junto y en proporción.
```
@media (min-width: 64rem) and (orientation: landscape) {
  html { font-size: clamp(0.875rem, calc(0.5673rem + min(0.641vh, 0.3606vw)), 1.125rem); }
}
```
- **Calibración** (alto efectivo → raíz): 768 → **14px** (piso) · 1080 → **16px** (base, igual que antes) · 1440 → **18px** (techo). Lineal entre medio.
- **Por el lado menor:** el alto efectivo es `min(alto, ancho × 9/16)`, así una ventana 16:10 o baja no desborda la regla de "sin scroll a 1080" y una angosta no agranda la letra.
- **Tope:** pasado 18px la letra no crece más. El layout **sí** sigue ocupando todo el ancho de la ventana (la grilla y las cartas se estiran); no hay ancho máximo centrado. *(2026-12-17: se probó `max-w-shell` centrado y se descartó; el usuario no quiere canvas vacío a los costados del shell.)*
- **Zoom y preferencias:** los límites están en `rem`, así respetan el tamaño de letra que eligió el usuario, y el zoom del navegador sigue funcionando (al hacer zoom la ventana CSS se achica, la raíz baja al piso de 14px y ese piso crece con el zoom). WCAG 1.4.4.
- **Mobile y vertical:** fuera de la media query (menos de 1024px de ancho, u orientación vertical) la raíz queda en el 100 % del navegador (16px) y aplica la escala mobile (Epic G). Mobile se detecta por **ancho + orientación**, no solo por relación de aspecto.
- **Piso de 12px:** con raíz de 14px, `text-xs` daría 10,5px. Por eso `--text-xs` y `--text-label` usan `max(…rem, 12px)`: nunca bajan de 12px (regla de Tipografía).

**Unidades (regla):** todo tamaño de la interfaz va en `rem` (o en clases de Tailwind, que ya son rem): tipografía, espaciado, radios (`--radius-*`), anchos de diálogos, alto mínimo del shell, íconos (`IconRenderer` convierte su `size` en px de diseño a rem: `size / 16`) y el tema de AG Grid (`fontSize`, `rowHeight`, `headerHeight` en rem). **Excepciones en px:** bordes de 1px, las sombras (`--shadow-*`), anillos de foco y el piso de 12px. Los valores "en px" de este documento son de diseño a raíz 16px (1920×1080); en pantalla escalan con la raíz.

**Principios técnicos**
- **Layout fluido, no de tamaños fijos:** anchos con `fr`, `minmax()` y `flex`. `min-w-0` en los hijos de un grid o flex que deban poder achicarse.
- **Container queries para componentes** (`@container` de Tailwind v4): los componentes se adaptan al **ancho de su contenedor**, no al de la ventana. Abrir Expense Detail angosta la columna central sin que cambie el viewport.
- **Media queries solo para el shell:** cantidad de columnas, sidebar expandida o colapsada por defecto, el paso a mobile y la raíz fluida.
- **Alto del shell con `dvh`**, no `vh`.
- **Anchos mínimos:** cada componente declara el mínimo con el que sigue siendo usable (columnas de la grilla con `minWidth`, cartas con `min-w`) y, por debajo, scroll horizontal interno o menos columnas; nunca solapamiento. Los `minWidth` de AG Grid son px de la librería y no escalan (aceptado).
- **Cartas y gráficos:** fluidos. Las grillas de cartas usan `repeat(auto-fit, minmax(X, 1fr))` o container queries (la banda del mes); los gráficos toman el ancho de su card y se redibujan al cambiar de tamaño.

**Rangos (ancho en píxeles CSS)**
- **Escritorio horizontal desde 1024:** raíz fluida (14 a 18px) + layout de tres columnas. Rangos 1280 a 1535 con layout compacto (panel más angosto, sidebar que se colapsa al abrir el panel): pendiente (B.2.3).
- **Menos de 1024 o vertical:** tablet y mobile, Epic G (drawer o tab bar, lista de cards en lugar de grilla). Pendiente de diseño.
- **Más de ≈2560 (con raíz de 18px):** la letra queda en 18px y el layout sigue ocupando el ancho completo.

**Alto:** vale la regla de "sin scroll de página" a partir de 1080 de alto; como la raíz baja con el alto, en 768 todo se achica en proporción (14/16) y la regla se sostiene mejor. Debajo de `min-h-216` (54rem) la página scrollea en vez de aplastar el contenido.

**Pruebas de referencia:** 1280×720, 1366×768, 1440×900, 1536×864, 1920×1080, 1920×1200, 2560×1440 y 3440×1440 (ultrapanorámico), más zoom del navegador al 150 % y 200 %.

## CategoryBadge
Toma `color` e `icon` de la categoría (base de datos):
```
contenedor: inline-flex items-center gap-1.5 rounded-lg px-3 py-1
fondo:      color-mix(in srgb, <color> 15%, white)
texto/ícono: color-mix(in srgb, <color> 55%, black 45%)   (2026-12-17: con 80% lima daba 2,76:1 y ámbar 2,95:1; con 55% el peor es lima, 5,25:1)
texto:      13px font-medium; ícono 15px
```
Es la **pill con nombre**: se usa en la grilla, en la fila "Category" del preview, en el dropdown de categoría y como vista previa en el panel de creación de categoría.

## CategoryAvatar *(implementado 2026-11-01; compila, sin verificar visualmente)*
Imagen de categoría **cuadrada** con esquinas redondeadas (`rounded-md`), **sin nombre**. Se usa en `ExpensePreviewCard` y, a futuro, en el panel de detalle del gasto.
```
fondo / ícono: los mismos tonos que CategoryBadge (pastel 15% / ícono 55% + negro 45%)
tamaños:       input() con opciones fijas — sm 32px (ícono 16) / md 48px (ícono 24) / lg 64px (ícono 32)
```
- **Un solo cálculo de tonos:** `shared/color-calculation.ts` expone `colorCalculationForeground(color)` (55% color + 45% negro; 2026-12-17, AA) y `colorCalculationBackground(color)` (15% color + blanco); `CategoryBadge` y `CategoryAvatar` las usan. No se duplican.
- **Sin categoría elegida el avatar sí se muestra**, con el valor por defecto: color `#768bad` e ícono `receipt-text` *(decidido 2026-11-01; reemplaza "sin categoría no se muestra avatar")*. Recibe `ExpenseCategory | undefined`. `CategoryBadge` acepta `Pick<Category, 'name' | 'color' | 'icon'>`.
- **Accesibilidad:** objetivo: `input()` opcional de etiqueta; con etiqueta → `role="img"` + `aria-label`, sin etiqueta → `aria-hidden="true"` (caso habitual: el nombre ya está al lado). **Hoy siempre es `aria-hidden="true"`; el `input()` de etiqueta está pendiente.**
- Revisar contraste del ícono en colores claros (amarillo).

## Banda del mes (summary) *(decidido 2026-12-15 como cuatro cards; rehecho 2026-12-17 como banda, critique F3; implementado en `summary/summary-cards`)*
**Una sola card que se lee como una cuenta: Total income − Total expenses = Net balance.** Reemplaza la fila de cuatro cards iguales (la "fila de KPIs de plantilla"): el resultado del mes (Net) es lo principal, ingresos y gastos explican de dónde sale, y la categoría más usada baja a un dato chico en el pie.
```
banda:     @container rounded-lg border border-border-light bg-bg-surface p-4 shadow-xs
celdas:    grid; base 1 columna · @xl: 3 columnas · @3xl: income | − | expenses | = | net
           (grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.2fr)])
celda:     flex flex-col gap-2 p-4 (todas iguales, sin fondo)
encabezado: flex h-6 items-center gap-2 → ícono 20px (aria-hidden) + título text-sm font-semibold text-text-primary
montos:    min-h-28 (@7xl: min-h-20), una línea por moneda; income/expenses text-amount, Net text-2xl; font-semibold leading-tight wrap-break-word
operador:  íconos Lucide `minus` y `equal` de 24px en text-text-tertiary, aria-hidden, alineados con los montos (mt-12 = p-4 + h-6 + gap-2; h-28, @7xl: h-20); solo desde @3xl
comparación: text-xs, debajo de su monto; desde @7xl (banda de 80rem) al lado, en la misma línea. Cambian todas juntas
pie:       mx-4 mt-1 border-t border-border-light pt-3 text-xs, flex wrap justify-between:
           "Changes vs. <mes anterior>" (text-text-tertiary) · "Most used category [CategoryBadge] · N expenses"
```
- **Por qué una banda:** cuatro cards del mismo tamaño dicen que los cuatro datos pesan lo mismo, y no es así. La cuenta con operadores muestra la relación (el Net sale de los otros dos) sin un gráfico.
- **Container queries, no media queries:** la banda se adapta al ancho de `<main>`, que cambia al abrir Expense Detail. Por debajo de `@xl` (36rem) las celdas se apilan; entre `@xl` y `@3xl` (48rem) van en tres columnas sin operadores; desde `@3xl` aparecen los operadores. Los operadores son `hidden` y no ocupan columna.
- **Net como principal:** monto en `text-2xl` y columna un poco más ancha (`1.2fr`). Sin fondo propio *(2026-12-17: el `bg-surface-soft` casi no se veía en claro, 1,05:1, y en oscuro se leía como una card encima de otra, 1,09:1)*. Negativo en `text-danger-text`.
- **Ícono junto al título, sin fondo** *(2026-12-17, D6)*: Income `trending-up` en `text-success`; Expenses `trending-down` en `text-danger`; Net `scale` en `text-primary`.
- **Sin pastilla de moneda** *(D7)*: el símbolo del formatter (`$` / `US$`) ya distingue ARS de USD. **Los montos no se truncan** *(D8)*: si no entran, saltan de línea.
- **Una línea por moneda;** ARS y USD nunca se suman. La zona de montos reserva dos líneas (`min-h-20`, que entra dos montos de 28px), así las comparaciones quedan alineadas entre celdas; con una sola moneda, la línea queda centrada.
- **Comparaciones** *(revisado 2026-12-17 tras ver la banda con datos reales: las cuentas estaban bien pero no se podían verificar)*: Income y Expenses en % ("+12%"); Net en diferencia de plata ("+$ 150.000,00").
  - **Cada comparación pegada a su monto**: el emparejamiento es por posición, así que **no lleva "(ARS)" / "(USD)"** (reemplaza la fila de comparaciones debajo de los montos con la moneda entre paréntesis).
  - **Al lado o debajo, todas juntas** *(2026-12-17, pedido del usuario)*: con `flex-wrap` cada comparación saltaba de a una al achicar la ventana. CSS no sabe cuándo saltó un texto, así que el cambio lo decide el **ancho de la banda** (container query), igual para todas las celdas: desde `@7xl` (80rem de contenido; ≈ 1536×864 y 1920×1080 con el panel cerrado) van al lado del monto (`flex-row items-center gap-x-3`); por debajo, debajo del monto (`flex-col gap-0.5`). La reserva de alto de la zona de montos sigue al modo: `min-h-28` debajo (dos montos con su comparación) y `min-h-20` al lado.
  - **Sin datos del mes anterior: "None in <mes anterior>"** ("None in Nov 2026") en `text-text-tertiary`: dice qué pasó y contra qué mes (reemplaza "No data", que no explicaba nada).
  - **Más de ±100% → diferencia en plata** *(critique F4)*: "+2.400%" no se puede leer (pasa cuando el mes anterior tuvo muy poco). Pasado el ±100% la comparación muestra la diferencia en plata con signo, como el Net ("+$ 230.000,00"). En la práctica solo pasa con subas: una baja llega como mucho a −100%. Flecha y color siguen la misma regla.
  - **El Net muestra también el valor anterior:** "+US$ 60,00 · was -US$ 60,00", el "was …" en `text-text-tertiary`. Sin él, un Net de US$ 0 con "+US$ 60" parecía un error (había pasado de −60 a 0).
  - Lectores de pantalla: cada comparación empieza con "vs. <mes anterior>:" en `sr-only`.
- **Flecha de 14px:** la dirección sigue al valor (`arrow-up` / `arrow-down` / `equal`); el color dice si es bueno: `text-success` / `text-danger` / `text-text-tertiary`. Decorativa (`aria-hidden`): el texto queda en `text-text-secondary` y su signo lleva el significado.
- **Pie solo con mes:** sin mes seleccionado (usuario sin movimientos) el pie no se muestra; quedaría la divisoria sola.
- **Categoría más usada** (en el pie, a la derecha): "Most used category" en `text-text-secondary`, la categoría como `CategoryBadge` (`sm`), igual que en la grilla y la dona *(2026-12-19, pedido del usuario; antes, una pastilla propia sin ícono)*, y "· N expenses" en `text-text-tertiary`. Sin categoría (o con error) no se muestra.
- **Carga** (solo la primera; en un `reload()` quedan los números viejos): dos barras `h-7 animate-pulse rounded-sm bg-border-medium motion-reduce:animate-none` en cada zona de montos, `aria-hidden`; la banda lleva `aria-busy`. **Error** *(2026-12-17, critique F10)*: un **solo aviso para toda la banda** en lugar de las celdas (antes "Couldn't load" en cada una, sin forma de reintentar ni aviso a lectores de pantalla): ícono `circle-alert` 20px `text-danger` (`aria-hidden`), "Couldn't load the monthly summary." en `text-sm font-medium text-text-primary` con `role="alert"`, y a la derecha el botón secundario "Try again" (`h-10 font-medium`, ver Botones) que llama a `reload()`. Mientras reintenta, el botón se deshabilita y dice "Trying again…". La banda conserva la card y su padding; el aviso va en una fila `flex flex-wrap items-center justify-between gap-4 p-4`.

## Modal Add Expense *(decidido 2026-11-01; layout de dos columnas y estado del panel implementados, compila, sin verificar visualmente; F.3.1 a F.3.6)*
Las imágenes de referencia del modal son **guía de composición**; los valores (colores, tipografía, radios, labels) salen de este documento.

**Estructura**
- Superficie de modal (ver "Superficies y composición"): `rounded-xl bg-bg-surface p-6 shadow-lg`, ancho `w-[min(55rem,calc(100vw-2rem))]` *(implementado)*.
- **Alto máximo y scroll** *(2026-12-17: en ventanas bajas el formulario quedaba tapado)*: la superficie lleva `max-h-[calc(100dvh-2rem)]` y es `flex flex-col`. Encabezado y selector Expense | Income quedan fijos (`shrink-0`); el cuerpo scrollea por dentro (`min-h-0 flex-1 overflow-y-auto`, con `-mx-6 px-6` para que la barra quede en el borde del modal). El pie con Cancel / Save es `sticky bottom-0 bg-bg-surface`: los botones se ven siempre y el contenido pasa por debajo. Si todo entra, no hay scroll ni cambio visual.
- Encabezado *(2026-12-17, extensión de D6)*: ícono de 24px **sin tile**, alineado con el título, en `text-primary` (expense) o `text-success` (income); título `text-xl font-semibold`; subtítulo `text-label text-text-secondary`; botón de ícono de cerrar (`x`, `aria-label="Close"`) a la derecha.
- Cuerpo en **dos columnas**: `grid grid-cols-1 md:grid-cols-2 gap-5`. En mobile la columna derecha baja debajo.
  - **Izquierda:** el `<form id="expense-form">` con los campos, incluido el campo `date` (`<input type="date">`, requerido). Labels según "Cards y formularios" (`text-label text-text-secondary`); cada campo con entidad creable lleva la acción "+ Create X" (ver Botones) a la derecha del label. Campo requerido: asterisco `text-danger-text` con (2026-12-17: `text-danger` daba 3,76:1) `aria-hidden="true"`; el requisito lo anuncia el `required` del control.
  - **Derecha:** siempre visible. Por defecto muestra `ExpensePreviewCard`; al tocar "+ Create X" la reemplaza el formulario de creación de esa entidad. Al crear o cancelar vuelve al preview. Solo un panel de creación a la vez: el estado es **un único signal** `openCreationForm` con unión de literales `'category' | 'account' | 'merchant' | 'payment' | 'preview'` (inicial `'preview'`), mostrado con `@switch`; apretar el botón "Create" del panel activo vuelve a `'preview'`. La columna derecha queda **fuera** del `<form>` de la izquierda (no hay `<form>` anidados).
- Pie: `border-t border-border-light pt-4 flex justify-end gap-3` con Cancel (secundario) y Save Expense (primario). El botón de envío está **fuera** del `<form>` y se asocia con `form="expense-form"`.
- **Escape y la X cierran todo el modal sin pedir confirmación** *(decidido 2026-11-01; se pierde lo escrito sin guardar)*.
- **Confirmación de descarte** *(F.3.6, decidido 2026-11-01, no implementado)*: si el panel de creación tiene cambios respecto de su valor inicial, Cancel y abrir otro "+ Create X" piden confirmación **dentro del propio panel**; no se abre un segundo modal. Los valores por defecto (color e ícono de Category) no cuentan como "escrito". La interfaz exacta de la confirmación sigue pendiente de decidir.
- Mientras se crea una entidad, su campo muestra el placeholder; al crearla, el valor nuevo queda autoseleccionado. *(Pendiente: si al cancelar se conserva la elección previa.)*
- **Selector Expense | Income** *(implementado 2026-11-02 en `AddTransactionDialog`)*: `fieldset` de radios arriba del cuerpo; el seleccionado es `bg-primary` (expense) o `bg-success-strong` (income; 2026-12-17: `bg-success` con texto blanco daba 2,28:1). El encabezado cambia con el tipo (título, subtítulo e ícono: expense usa el ícono por defecto de categoría, income `banknote-arrow-up`). `AddTransactionDialog` (`shell/`) es el padre; `ExpenseForm` e `IncomeQuickCreate` solo tienen el contenido. Notes lleva contador y tope de 200 caracteres.

**Paneles de creación (sin marco compartido)** *(decidido 2026-11-01; reemplaza a `PanelFrame`)*: no existe un componente marco entre `ExpenseForm` y los formularios de creación. Los formularios de la columna derecha (`QuickCreateForm` para Paid To, Account y Payment Method, y `CategoryQuickCreate`) se muestran directamente y cada uno lleva su propio encabezado y acciones, **con las mismas clases de Tailwind** para verse idénticos. Si aparece un tercer panel, se evalúa extraer el marco.
```
contenedor: rounded-md bg-bg-surface-soft p-4   (hijo: sin borde ni sombra)
encabezado: título text-base font-semibold · subtítulo text-label text-text-secondary  (sin flecha de volver)
error:      mensaje del servidor, role="alert", rounded-md bg-danger-soft p-3 text-label text-danger  (incluye el 409 por duplicado; se conservan los datos para reintentar)
acciones:   Cancel (secundario) a la izquierda, Create (primario) a la derecha, ambos flex-1
```
**Cancel es el único modo de volver al preview.** Estado: sin hacer (el estilo de los paneles de creación está pendiente).

**`Callout`** (`shared/` objetivo; hoy está **inline** en la vista previa y se extrae si se reutiliza): aviso informativo. `flex gap-2.5 rounded-md bg-primary-soft p-3 text-label text-text-secondary`, ícono `info` 16px `text-primary`, contenido por `ng-content`.

**`ExpensePreviewCard`** *(implementada 2026-11-01 en `expenses/expense-form/expense-preview-card/`; compila, sin verificar visualmente)* (presentacional, solo lectura; no es el panel de detalle):
- Recibe por `input.required<ExpensePreview>()` un objeto ya resuelto (nombres, no ids) armado por el formulario con un `computed` (`previewData`) que resuelve los ids contra las listas cargadas y devuelve `undefined` si no hay selección o la lista no cargó.
- Encabezado "Expense Preview" + subtítulo sobre el fondo `bg-bg-surface-soft`; adentro, tarjeta blanca hija `rounded-md bg-bg-surface p-4` (sin sombra).
- Tarjeta: `CategoryAvatar` **lg** *(cambia el md anterior; a confirmar)* + nombre del gasto `text-base font-semibold` + monto `text-amount font-semibold` (sin truncar). **Sin categoría elegida el avatar se muestra con el valor por defecto** (ver CategoryAvatar). Monto 0 = faltante. Una caja "Start filling the form…" aparece solo con el formulario vacío.
- Datos (Date, Paid To, Account, Payment Method, Category, Notes) en `<dl>` con `divide-y divide-border-light`: ícono 16px `text-text-tertiary`, término `text-label text-text-secondary`, valor `text-sm text-text-primary`. Category como `CategoryBadge`. Notas con `whitespace-pre-line`. La fecha `YYYY-MM-DD` se arma como fecha **local** (evita el corrimiento de un día en UTC-3).
- Valores faltantes: guion **"—"** en `text-text-tertiary`. Nunca datos ficticios.
- Sin `aria-live` (se anunciaría con cada tecla).

**`ColorSwatchPicker`**: grupo de radios estilizado — `<fieldset>` + `<legend>`, `<input type="radio">` ocultos (`sr-only`, `peer`) dentro de `<label>` que dibujan círculos `h-7 w-7 rounded-full`.
- Seleccionado: anillo `ring-2 ring-offset-2 ring-text-primary` + ícono `check` 16px (no solo color). Foco: `peer-focus-visible:ring-4 peer-focus-visible:ring-primary/12`.
- Nombre accesible = nombre del color. Muestra el hex del color elegido en un campo de **solo lectura** *(decidido 2026-11-01; sin hex personalizado en esta versión)*.

**`IconGridPicker`** *(implementado 2026-11-02)*: grilla de **5×2 con 10 íconos y sin celda "…"** *(decidido 2026-11-02; reemplaza "9 íconos + …")*; el catálogo completo queda fuera por ahora. `FormValueControl`. La lista de íconos (`preSetIcons`) entra por `input()`.
- Íconos: grupo de radios estilizado (igual que el de color); celda `aspect-square rounded-md border border-border-light`, ícono 20px `text-text-secondary`, hover `bg-bg-hover`.
- Seleccionada: fondo pastel + borde + ícono con los tonos del color de la categoría (misma función que `CategoryAvatar`).
- "…" es un **botón** aparte (no una opción), `aria-label="More icons"`; el catálogo completo queda para más adelante.
- Debajo, vista previa de la categoría con `CategoryBadge`.

## Formato de valores *(decidido 2026-11-01; locale de los montos cerrado 2026-12-13)*
> **Decidido 2026-12-13: los montos usan `'es-AR'`** (`$ 45.500,00` / `US$ 45.500,00`), fijo, no el locale del navegador; la interfaz sigue en inglés y las fechas en `'en'`. Contexto anterior: el código usaba `'es'` para los montos y `'en'` para la fecha. Opciones evaluadas: `'es'` (`45.500,00 ARS` / `45.500,00 US$`; no agrupa números de 4 cifras: `1500,00`), `'es-AR'` (`$ 45.500,00` / `US$ 45.500,00`) y `'en'` con `currencyDisplay: 'code'` (`ARS 45,500.00` / `USD 45,500.00`).

- Montos: `Intl.NumberFormat('es-AR', { style: 'currency', currency })` → `$ 45.500,00` / `US$ 45.500,00`. Formateador creado una sola vez.
- **Un monto nunca se trunca** *(2026-12-17, D8)*: nada de `truncate` ni `text-ellipsis` sobre un monto; si no entra, salta de línea o se achica el tamaño. Los textos libres (nombre, comercio, cuenta) sí pueden truncarse.
- Fechas: `dateStyle: 'medium'` → `Dec 10, 2023` (evita la ambigüedad día/mes).
- Las validaciones y sus mensajes salen del código (por ejemplo `min 0.01`), no de los mockups.

## Charts
*(2026-12-13)* Librería: **AG Charts Community**. Un gráfico nunca mezcla monedas: control segmentado chico ARS | USD, por defecto la moneda con más movimientos del período. El control aparece solo si el mes tiene gastos en las dos. **Uno solo para los dos gráficos** *(2026-12-19, pedido del usuario; antes, uno en cada cabecera)*: la moneda elegida vale para ambos, se mantiene al guardar o borrar un gasto y vuelve a la inicial al cambiar de mes.

**Una sola card para los dos gráficos** *(2026-12-19, pedido del usuario; antes, dos cards iguales)*: fila entre la banda del mes y la grilla, barras a la izquierda y dona a la derecha, con el mismo ancho. El selector de moneda va en una columna propia entre los dos, arriba, a la altura de los títulos; con una sola moneda la columna desaparece y los gráficos ocupan ese lugar. Card `h-64 rounded-lg border border-border-light bg-bg-surface p-8 shadow-xs`, separación `gap-8`. Los gráficos no llevan borde ni fondo propios. **Error:** un solo aviso para toda la card, "Couldn't load the expense charts.", con "Try again", como en la banda del mes.

**Colores en los dos temas** *(2026-12-18)*: AG Charts acepta variables CSS desde la versión 14, así que los gráficos leen los tokens con `var(--color-…)`, como la grilla, y cambian solos con el tema.

### Dona: gastos por categoría *(diseño 2026-12-18, implementado 2026-12-19 en `summary/category-chart`)*
```
                  Expenses by category
     _____        ● Food             46%   $ 48.000,00
   /       \      ● Transport        21%   $ 22.300,00
  $ 104.300,00    ● Home             14%   $ 15.000,00
   \ _____ /      ● Health            9%    $ 9.000,00
                  ● Pets              6%    $ 6.000,00
                  ● 3 more            4%    $ 4.000,00
```
- **Misma familia que la banda del mes:** `p-8` en la card (= el `p-4` de la banda más el `p-4` de sus celdas, así los títulos arrancan igual); encabezado `h-6` con ícono de 20px (`chart-pie`, `text-primary-text`) y título `text-sm font-semibold`; mismos textos de vacío y error y mismas barras de carga. Las barras por día usan lo mismo, con `chart-column`.
- **Disposición:** la dona a la izquierda, usando todo el alto interno de la card (`h-48 w-48`, 12rem, agujero al 75%); a la derecha, título y lista. Con el título arriba de todo, la dona quedaba más chica y el total no entraba en el centro.
- **Gráfico angosto** (menos de 30rem, por ejemplo con el detalle abierto en 1366×768): se oculta la dona y queda la lista, que tiene toda la información.
- **Relleno liso**, sin degradado ni textura.
- **Período:** el mes de la página. Sin selector propio: dos meses distintos en la misma pantalla se prestan a confusión.
- **La lista es la que se lee; la dona da la proporción.** La lista va siempre a la vista, ordenada de mayor a menor, con nombre, porcentaje y monto. No alcanza con los colores: en la paleta hay pares casi iguales (emerald y teal; violet y fuchsia para quien no distingue bien el rojo), y dos categorías pueden tener el mismo color.
- **La dona muestra todas las categorías; la lista, hasta 6 filas** *(2026-12-19, pedido del usuario)*. Con 6 categorías o menos, la lista las muestra todas. Con más: las 5 de mayor gasto y una última fila, con el punto en `border-medium`, que dice solo cuántas quedan ("7 more"), sin nombres para no llenarla de texto. Esa fila suma sus montos y porcentajes.
- **Al pasar el mouse por un segmento:** el `CategoryBadge` de la categoría (ícono, nombre y color) arriba del puntero, siguiéndolo, con `rounded-lg shadow-md`. Nada más: sin monto. Es HTML propio: el cartel de AG Charts va apagado porque no puede mostrar componentes de Angular *(2026-12-19, pedido del usuario; antes, un cartel de AG Charts con solo el nombre)*.
- **Color:** el de la categoría, tal cual, en los dos temas. Entre segmentos, separación de 2px en `bg-surface`. Cuatro colores en claro (emerald, amber, teal, lime) y uno en oscuro (brown) no llegan a 3:1 contra la card: lo compensa la lista.
- **Centro:** total del mes **con centavos**, `text-base font-semibold tabular-nums`, con "Total" debajo en `text-label text-text-secondary`. *(2026-12-18, pedido del usuario: en una app de finanzas cada centavo cuenta; antes iba sin centavos, en `text-lg` y con el agujero al 62%.)* El agujero al 75% mide 9rem y entra hasta `$ 999.999.999,99` o `US$ 1.234.567,89` sin agrandar la card. Es HTML encima del gráfico, no texto del canvas: así usa los tokens y escala con la página.
- **Porcentajes:** enteros; menos de 1 se muestra "<1%".
- **Todos los gastos del mes cuentan**, también los Pending, igual que en Total expenses: los dos totales tienen que coincidir.
- **Accesibilidad:** la lista es una lista real (`<ul>`). El gráfico repite lo mismo, así que va con `aria-hidden` y fuera del recorrido con teclado.
- **Estados:** carga, un anillo y barras grises; vacío, "No expenses this month"; error, el aviso de la card.

### Barras: gastos por día *(diseño 2026-12-18 a partir de una referencia del usuario; implementado 2026-12-20 en `summary/daily-chart`)*
- **Una barra por día** del mes de la página. Los días sin gastos quedan vacíos.
- **Un solo tono para todas las barras** y uno más fuerte para **el día de mayor gasto**, que lleva su monto arriba. El tono no significa nada más: los demás montos se ven al pasar el mouse. Si dos días empatan, los dos van en el tono fuerte y el monto va solo en el primero. El monto no se corta ni pisa el eje: el gráfico deja lugar arriba y a la derecha, y separa las etiquetas del eje Y si la barra más alta es de los días 1 a 4 *(2026-12-19)*.
- **Colores** *(tokens agregados 2026-12-19)*: barras `--color-chart-bar` y destacada `--color-chart-bar-strong`. En claro, `color-mix(primary 70%, bg-surface)` (3,27:1) y `primary`. En oscuro, `color-mix(primary-text 60%, bg-surface)` (3,16:1) y `primary-text`. Reemplaza `#CFE3FF`, que daba 1,31:1 y no llegaba al 3:1 que pide este documento para gráficos.
- **Al pasar el mouse por una barra** *(2026-12-19)*: un cartel chico con el día y el monto con centavos, "Nov 12 · $ 8.300,00". Los días sin gastos no muestran nada. Va arriba del puntero y lo sigue, como el de la dona: `bg-surface`, borde `border-medium`, `rounded-sm shadow-md`, `text-label font-medium`. La barra responde hasta 6px alrededor, porque al lado de un día muy alto las demás miden 1 o 2px.
- **Ejes:** etiquetas en los días 1, 5, 10, 15, 20, 25 y 30; montos abreviados con `formatShortAmount` (`$400 k`, `$1,2 M`) *(2026-12-19: es el formato del navegador para Argentina; antes `$ 400k`)*, con no más de 4 líneas de guía, lisas y en `border-light`. Textos en `text-secondary`. Los dos colores van puestos a mano: los que trae AG Charts no cambian con el tema. Sin líneas verticales.
- **Accesibilidad:** `role="img"` con un resumen ("Highest day: Nov 10, $ 45.000,00"). El detalle por día está en la grilla.
- **Estados** *(2026-12-20)*: los mismos de la dona. Carga, barras grises con `animate-pulse`; vacío, "No expenses this month" en lugar de los ejes; error, el aviso de la card.

### Líneas
- **Line**: línea `primary` (`#0064C8`), área bajo la curva `linear-gradient(to bottom, rgba(0,100,200,0.22), rgba(0,100,200,0.02))`, puntos `primary` con borde blanco 3px.

## Tabla / AG Grid desktop
Tema con `themeQuartz.withParams` en TypeScript. Los colores leen los tokens como `var(--color-…)` *(2026-12-17, tema oscuro: AG Grid pasa el texto tal cual al CSS)*, así la grilla sigue al tema sin código extra:
```ts
backgroundColor: 'var(--color-bg-surface)',
chromeBackgroundColor: 'var(--color-bg-surface-soft)',   // header
borderColor: 'var(--color-border-light)',
rowHoverColor: 'var(--color-bg-hover)',
selectedRowBackgroundColor: 'var(--color-primary-selected)',  // como el resto de elementos seleccionados
foregroundColor: 'var(--color-text-primary)',
browserColorScheme: 'inherit',   // barras de scroll según el tema (2026-12-19: por defecto quedaban claras en oscuro)
fontFamily: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
fontSize: '0.8125rem',              // 13px a raíz 16; rem para escalar con la raíz fluida (2026-12-17)
rowHeight: '2.75rem',                // 44px
headerHeight: '2.625rem',            // 42px
wrapperBorder: false,                // el borde lo pone la card padre
```
La grilla va dentro de una card padre de contenido (`<section>` con `p-5 shadow-xs`).
Columnas objetivo: Date, Merchant, Category, Account, Amount (alineado a la derecha, font-weight 600), Status, Notes. **Sin columna de checkbox** *(2026-12-17, critique F6; revierte el checkbox de 2026-11-01)*: la selección es de una fila y se hace con click o teclado sobre la fila (`enableClickSelection`, `checkboxes: false`), resaltada con `primary-selected`. El checkbox sugería selección múltiple y acciones masivas que no existen; vuelve solo si se construyen. La celda de Category usa `CategoryBadge`.
**Status: pastilla en los dos estados** *(2026-12-17)*: la celda muestra `StatusBadge` para Completed y Pending. Se probó marcar solo Pending (critique F5: la pastilla verde en cada fila era ruido) y se descartó por ahora: la celda vacía se leía como dato faltante. Alternativa pendiente de decidir: Completed como texto `text-text-tertiary` sin pastilla.
**Alto de la grilla según sus filas** *(2026-12-17, critique F7; reemplaza "ocupa todo lo que sobra")*: con pocos gastos, la card se estiraba hasta el fondo y quedaba una losa blanca vacía. Ahora la grilla mide `encabezado + filas × alto de fila` (con un mínimo de **4 filas**, para que el aviso de carga o de "sin gastos" tenga lugar, y `1rem` de margen por si aparece la barra de scroll horizontal), calculado en rem con los mismos valores del tema. **Tope:** lo que sobra de la columna central; si las filas no entran, la card se achica a ese alto (`min-h-0` en host, card y `ag-grid-angular`) y AG Grid scrollea por dentro como antes. Debajo de una grilla corta se ve el canvas.
**Grilla vacía** *(2026-12-17, polish)*: el aviso de AG Grid dice "No expenses this month" (`localeText.noRowsToShow`), igual que la banda; no el "No Rows To Show" por defecto.
**Error al cargar la grilla** *(2026-12-19)*: si falla el pedido de gastos, la card queda en su lugar y, en vez de la tabla, muestra una línea: ícono `circle-alert` en `text-danger` (20px, `aria-hidden`) y "Couldn't load the expenses." en `text-sm font-medium text-text-primary`, igual que el aviso de los gráficos. Antes decía "No expenses this month", que era falso. **Sin "Try again" ni `role="alert"`:** la card de los gráficos, justo arriba, usa el mismo pedido; su botón recarga todo y su aviso ya se anuncia al lector de pantalla. Si la grilla se muestra alguna vez sin los gráficos, necesita los suyos.
**Rango de fechas pendiente o fallido** *(2026-12-20)*: el mes de la página sale de ese pedido, así que sin él no se sabe si hay gastos. Mientras llega, la banda, los gráficos y la grilla muestran su carga; si falla, cada uno su aviso de error, y "Try again" vuelve a pedir el rango. El título del mes muestra una barra gris animada mientras carga y "Month unavailable" si falla; "No expenses" queda para la cuenta sin gastos. Los textos de mes vacío aparecen solo cuando los datos llegaron y están vacíos.
**Amount con `minWidth: 160`** *(2026-12-17, D8)*: AG Grid corta con "…" lo que no entra, y `US$ 1.234.567,89` no entra en el `minWidth: 120` por defecto. Con 160 la grilla scrollea antes de cortar un monto.

## Mobile
No replicar AG Grid — usar cards, listas, bottom sheets, tab bar inferior, filtros como chips, gráficos compactos.

Pantallas sugeridas: Summary (header+avatar, selector de mes, búsqueda/filtros, summary cards, donut, bar chart, transacciones recientes, tab bar); Expenses (selector de mes, buscador/filtros, segmented control All/Income/Expense, chips de categoría, lista agrupada por fecha); Analytics/Budgets (tabs, donut, tendencia, barras de progreso de presupuesto); Add expense (bottom sheet, mismo patrón de dropdown con creación inline que desktop, botón primario full-width).

Bottom sheet: `border-radius: 24px 24px 0 0; box-shadow: 0 -16px 40px rgba(15,23,42,0.18); padding: 20px`. Overlay: `rgba(15,23,42,0.32)` + `backdrop-filter: blur(8px)`. Bottom tab: `height: 72px; background: rgba(255,255,255,0.92); backdrop-filter: blur(16px); border-top: 1px solid #E5EAF1`.

## Iconografía
Lucide (`@lucide/angular` + `@lucide/icons`), siempre a través de `<app-icon-renderer>`. Stroke 1.75px (default del componente).

Tamaños: sm 16 / md 20 / lg 24 / xl 32.
- 20px: íconos principales (navegación, logo, calendario, búsqueda).
- 16px: íconos secundarios (chevrons, check, botones de ícono).
- Excepción: CategoryBadge usa 15px.

Color: pasar `[iconColor]="'currentColor'"` y controlar el color con clases de texto en el contenedor, para que siga los estados de interacción.

**Íconos de encabezado sin tile** *(decidido 2026-12-17, D6, aplicado a toda la app)*: un ícono decorativo junto a un título va **solo, sin cuadrado de color de fondo**, alineado con el título y con el color del tono (`text-primary`, `text-success`, `text-danger`…), `aria-hidden`. Aplica a summary cards (20px), `AddTransactionDialog` (24px) y `ConfirmDialog` (24px, rojo en el borrado). No aplica a: el **logo** (es la marca) ni a `CategoryAvatar` donde representa la categoría real del gasto (es contenido, no decoración). Motivo: anti-referencia "estilo hecho por IA" de `DESIGN.md`.

## Componentes del sistema
Implementados: AddTransactionDialog, CategorySelect, ColorSwatchPicker, IconGridPicker, IncomeQuickCreate (2026-11-02, informados por el usuario), AppShell (parcial), Sidebar, Topbar, MonthSelector, SearchInput, CategoryBadge, ExpensesGrid (TransactionTable), ExpenseForm (dos columnas, 2026-11-01), CategoryQuickCreate, QuickCreateForm, CategoryAvatar y ExpensePreviewCard (2026-11-01, sin verificar visualmente), SummaryCards (2026-12-15, falta carga/error).
Pendientes: Callout compartido (hoy duplicado en cuatro lugares), banner de error del servidor, ChartCard, TransactionRow, InspectorPanel, MobileBottomSheet, MobileTabBar.
Descartados: CreateNestedSubmenu (2026-11-01: la creación pasa a la columna derecha del modal) y PanelFrame (2026-11-01: cada formulario de creación lleva su propio encabezado y acciones).
