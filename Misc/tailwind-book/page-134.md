### Improving all-caps legibility

The letter-spacing in most font families is optimized for normal “sentence case” text — a capital letter followed by mostly lowercase letters.

Lowercase letters have a lot of variety visually. Letters like *n*, *v*, and *e* fit entirely within a typeface’s x-height, other letters like *y*, *g*, and *p* have *descenders* that poke out below the baseline, and letters like *b*, *f*, and *t* have *ascenders* that extend above.

```html
<!-- Typography Anatomy Diagram -->
<div class="flex justify-center p-12 bg-white border border-slate-200 shadow-sm">
  <div class="relative">
    <div class="text-6xl font-serif text-slate-900 leading-none relative z-10" style="font-family: 'Times New Roman', serif;">typography</div>
    
    <!-- Guidelines -->
    <div class="absolute top-[14px] w-[120%] -left-[10%] h-px bg-red-300"></div>
    <div class="absolute top-[14px] -left-[10%] text-[10px] font-medium text-slate-900 -translate-y-full pb-1">ascender</div>

    <div class="absolute top-[26px] w-[120%] -left-[10%] h-px bg-red-300"></div>
    <div class="absolute top-[26px] -left-[10%] text-[10px] font-medium text-slate-900 -translate-y-full pb-1">x-height</div>

    <div class="absolute bottom-[13px] w-[120%] -left-[10%] h-px bg-red-300"></div>
    <div class="absolute bottom-[13px] -left-[10%] text-[10px] font-medium text-slate-900 -translate-y-full pb-1">baseline</div>

    <div class="absolute bottom-0 w-[120%] -left-[10%] h-px bg-red-300"></div>
    <div class="absolute bottom-0 -left-[10%] text-[10px] font-medium text-slate-900 -translate-y-full pb-1">descender</div>
  </div>
</div>
```

All-caps text on the other hand isn’t so diverse. Since every letter is the same height, using the default letter-spacing often leads to text that is harder to read because there are fewer distinguishing characteristics between letters.

For that reason, it often makes sense to increase the letter-spacing of all-caps text to improve readability:

```html
<!-- All-caps Letter Spacing -->
<div class="flex flex-col space-y-12 items-center p-12 bg-white border border-slate-200 shadow-sm">
  
  <div class="text-xl font-bold text-slate-900 uppercase">FULL STACK DEVELOPER</div>

  <div class="relative">
    <div class="text-xl font-bold text-slate-900 uppercase tracking-wider">FULL STACK DEVELOPER</div>
    <div class="absolute right-0 top-1/2 transform translate-x-full pl-2 flex items-center">
      <div class="h-px bg-red-300 w-8"></div>
      <span class="text-[10px] font-mono text-slate-500 ml-2">letter-spacing: 0.05em;</span>
    </div>
  </div>

</div>
```

