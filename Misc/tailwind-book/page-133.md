### Tightening headlines

When someone designs a font family, they design it with a purpose in mind.

A family like Open Sans is designed to be highly legible even at small sizes, so the built-in letter-spacing is a lot wider than a family like Oswald which is designed for headlines.

```html
<!-- Open Sans vs Oswald -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-12 space-y-12">
  <div>
    <div class="text-xs font-bold text-slate-900 mb-2 font-sans">Open Sans</div>
    <h2 class="text-3xl text-slate-900 font-sans">Team Communication Made Easy</h2>
  </div>
  <div>
    <div class="text-xs font-bold text-slate-900 mb-2 font-sans">Oswald</div>
    <h2 class="text-3xl text-slate-900 font-oswald font-bold uppercase tracking-tight" style="font-family: 'Oswald', sans-serif;">Team Communication Made Easy</h2>
  </div>
</div>
```

If you want to use a family with wider letter-spacing for headlines or titles, it can often make sense to decrease the letter-spacing to mimic the condensed look of a purpose-built headline family:

```html
<!-- Tightening Open Sans -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-12 space-y-12 mt-12">
  <div>
    <div class="text-xs font-bold text-slate-900 mb-2 font-sans">Open Sans</div>
    <h2 class="text-3xl text-slate-900 font-sans">Team Communication Made Easy</h2>
  </div>
  <div class="relative">
    <div class="text-xs font-bold text-slate-900 mb-2 font-sans">Open Sans</div>
    <h2 class="text-3xl text-slate-900 font-sans tracking-tight">Team Communication Made Easy</h2>
    <div class="absolute right-0 top-1/2 transform translate-x-full pl-2">
      <div class="flex items-center h-px bg-red-300 w-8"></div>
      <span class="text-[10px] font-mono text-slate-500 ml-2">letter-spacing: -0.05em;</span>
    </div>
  </div>
</div>
```

Avoid trying to make this work the other way around though — headline fonts rarely work well at small sizes even if you increase the letter spacing.

