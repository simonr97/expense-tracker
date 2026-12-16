import { Component, effect, input, signal } from '@angular/core';
import { LucideDynamicIcon, LucideIconData } from '@lucide/angular';
import { lucideDynamicIconImports } from '@lucide/icons/dynamic';

@Component({
  selector: 'app-icon-renderer',
  imports: [LucideDynamicIcon],
  templateUrl: './icon-renderer.html',
  styleUrl: './icon-renderer.css',
})
export class IconRenderer {
  iconName = input.required<string>();
  iconColor = input.required<string>();
  size = input<number>(24);
  // Design system: all iconography uses a 1.75px stroke.
  strokeWidth = input<number>(1.75);

  resolvedIcon = signal<LucideIconData | null>(null);

  constructor() {
    effect(() => {
      const name = this.iconName();
      (async () => {
        const icon = await lucideDynamicIconImports[name as keyof typeof lucideDynamicIconImports]?.();
        // Each dynamic import is an ES module whose default export is the icon; an unknown name gives undefined.
        // @lucide/icons types `name` as optional, @lucide/angular requires it: fall back to the requested name.
        const data = icon?.default;
        this.resolvedIcon.set(data ? { ...data, name: data.name ?? name } : null);
      })();
    });
  }
}
