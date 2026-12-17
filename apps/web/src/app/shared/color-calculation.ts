export function colorCalculationForeground (color: string) {
  // The mix comes from CSS variables, so the same string works in both themes (design system: "Tema oscuro").
  // Light: 55% + black on a 15% tint; the worst, lime, gives 5.25:1. Dark: 60% + white on a 20% surface tint;
  // the worst, brown, gives 5.08:1. Both AA (4.5:1) for the whole palette.
  return `color-mix(in srgb, ${color} var(--cat-fg-amount), var(--cat-fg-mix))`;
}

export function colorCalculationBackground (color: string) {
  return `color-mix(in srgb, ${color} var(--cat-bg-amount), var(--cat-bg-mix))`;
}
