Taking samples of different hues with 100% saturation and 50% lightness, we can get a good sense of the perceived brightness of different colors around the color wheel:

```html
<!-- Perceived Brightness Graph -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative w-80 h-64 border-l border-b border-slate-300">
    <!-- Grid Lines (Same) -->
    <div class="absolute inset-0 grid grid-cols-10 grid-rows-6">
      <div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div>
      <div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div>
    </div>

    <!-- Data Points (Scattered) -->
    <div class="absolute top-[50%] left-[8%] w-6 h-6 rounded-full bg-[#ff0000] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[40%] left-[17%] w-6 h-6 rounded-full bg-[#ff8000] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[15%] left-[25%] w-6 h-6 rounded-full bg-[#ffff00] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[25%] left-[33%] w-6 h-6 rounded-full bg-[#80ff00] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[28%] left-[42%] w-6 h-6 rounded-full bg-[#00ff00] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[25%] left-[50%] w-6 h-6 rounded-full bg-[#00ff80] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[20%] left-[58%] w-6 h-6 rounded-full bg-[#00ffff] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[48%] left-[67%] w-6 h-6 rounded-full bg-[#0080ff] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[60%] left-[75%] w-6 h-6 rounded-full bg-[#0000ff] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[52%] left-[83%] w-6 h-6 rounded-full bg-[#8000ff] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[35%] left-[92%] w-6 h-6 rounded-full bg-[#ff00ff] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[45%] left-[100%] w-6 h-6 rounded-full bg-[#ff0080] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>

    <!-- Labels -->
    <div class="absolute -left-8 top-0 text-[10px] font-bold text-slate-900">100%</div>
    <div class="absolute -left-8 top-1/2 text-[10px] font-bold text-slate-500 transform -rotate-90 origin-right translate-x-4 -translate-y-12">LUMINOSITY</div>
    <div class="absolute -left-8 bottom-0 text-[10px] font-bold text-slate-900">0</div>
    
    <div class="absolute -bottom-6 left-0 text-[10px] font-bold text-slate-900">0</div>
    <div class="absolute -bottom-6 left-1/2 text-[10px] font-bold text-slate-500 transform -translate-x-1/2">HUE</div>
    <div class="absolute -bottom-6 right-0 text-[10px] font-bold text-slate-900">360°</div>
  </div>
</div>
```

As expected, yellow has a higher perceived brightness than blue. But what’s interesting here is that perceived brightness doesn’t simply change linearly from the darkest hue to the lightest hue — instead, there are three separate local minimums (*red, green, and blue*) and three local maximums (*yellow, cyan, and magenta*).

### Changing brightness by rotating hue

On the surface, this is certainly an interesting thing to understand about color. But things get really interesting when you realize how you can use this knowledge in your designs.

