Normally when you want to change how light a color looks, you adjust the *lightness* component:

```html
<!-- Lightness Variation -->
<div class="flex justify-center space-x-12 p-12 bg-white text-center">
  <div>
    <div class="w-24 h-24 rounded bg-[#004080] mb-4"></div>
    <div class="text-xs text-slate-500">H 210</div>
    <div class="text-xs text-slate-500">S 100%</div>
    <div class="text-xs font-bold text-slate-900">L 25%</div>
  </div>
  <div>
    <div class="w-24 h-24 rounded bg-[#0080ff] mb-4"></div>
    <div class="text-xs text-slate-500">H 210</div>
    <div class="text-xs text-slate-500">S 100%</div>
    <div class="text-xs font-bold text-slate-900">L 50%</div>
  </div>
  <div>
    <div class="w-24 h-24 rounded bg-[#80bfff] mb-4"></div>
    <div class="text-xs text-slate-500">H 210</div>
    <div class="text-xs text-slate-500">S 100%</div>
    <div class="text-xs font-bold text-slate-900">L 75%</div>
  </div>
</div>
```

While this does work to lighten or darken a color, you often lose some of the color’s *intensity* — the color also looks closer to white or to black, not just lighter or darker.

```html
<!-- Lightness vs Intensity -->
<div class="flex justify-center p-12 bg-white items-center">
  <div class="relative w-32 h-32 rounded-2xl bg-gradient-to-b from-[#80bfff] to-[#0080ff] flex items-center justify-center shadow-lg">
    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0080ff]">
      <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>
    </div>
    
    <!-- Labels -->
    <div class="absolute top-0 right-[-140px] flex items-center">
      <div class="w-8 h-px bg-slate-300 mr-2"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(210, 100%, <span class="font-bold text-slate-900">75%</span>)</span>
    </div>
    <div class="absolute bottom-0 right-[-140px] flex items-center">
      <div class="w-8 h-px bg-slate-300 mr-2"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(210, 100%, <span class="font-bold text-slate-900">50%</span>)</span>
    </div>
  </div>
</div>
```

Since different hues have a different perceived brightness, another way you can change the brightness of a color is *by rotating its hue*.

To make a color lighter, rotate the hue towards the nearest bright hue — 60°, 180°, or 300°.

```html
<!-- Hue Rotation for Brightness -->
<div class="flex justify-center p-12 bg-white items-center">
  <div class="relative w-32 h-32 rounded-2xl bg-gradient-to-b from-[#00ffbf] to-[#0080ff] flex items-center justify-center shadow-lg">
    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#0080ff]">
      <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>
    </div>
    
    <!-- Labels -->
    <div class="absolute top-0 right-[-140px] flex items-center">
      <div class="w-8 h-px bg-slate-300 mr-2"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">190</span>, 100%, 50%)</span>
    </div>
    <div class="absolute bottom-0 right-[-140px] flex items-center">
      <div class="w-8 h-px bg-slate-300 mr-2"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">210</span>, 100%, 50%)</span>
    </div>
    
    <!-- Arrow -->
    <div class="absolute right-[-20px] top-8 bottom-8 border-r border-red-300 w-4">
      <div class="absolute -top-1 -right-[3px] w-1.5 h-1.5 border-t border-r border-red-300 transform -rotate-45"></div>
    </div>
  </div>
</div>
```

