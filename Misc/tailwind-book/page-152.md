# Don’t let lightness kill your saturation

In the HSL color space, as a color gets closer to 0% or 100% lightness, the impact of saturation is weakened — the same saturation value at 50% lightness looks more colorful than it does at 90% lightness.

```html
<!-- Saturation/Lightness Graph -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative w-80 h-64 border-l border-b border-slate-300">
    <!-- Grid Lines -->
    <div class="absolute inset-0 grid grid-cols-10 grid-rows-6">
      <div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div>
      <div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div>
    </div>

    <!-- Data Points (Linear) -->
    <div class="absolute top-[50%] left-[10%] w-4 h-4 rounded-full bg-[#0f172a] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[25%] w-4 h-4 rounded-full bg-[#1e3a8a] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[40%] w-4 h-4 rounded-full bg-[#3b82f6] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[55%] w-4 h-4 rounded-full bg-[#60a5fa] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[70%] w-4 h-4 rounded-full bg-[#93c5fd] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[85%] w-4 h-4 rounded-full bg-[#bfdbfe] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[100%] w-4 h-4 rounded-full bg-[#dbeafe] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>

    <!-- Labels -->
    <div class="absolute -left-8 top-0 text-[10px] font-bold text-slate-500">100%</div>
    <div class="absolute -left-8 top-1/2 text-[10px] font-bold text-slate-900 transform -rotate-90 origin-right translate-x-4 -translate-y-12">SATURATION</div>
    <div class="absolute -left-8 bottom-0 text-[10px] font-bold text-slate-900">0</div>
    
    <div class="absolute -bottom-6 left-0 text-[10px] font-bold text-slate-900">0</div>
    <div class="absolute -bottom-6 left-1/2 text-[10px] font-bold text-slate-500 transform -translate-x-1/2">LIGHTNESS</div>
    <div class="absolute -bottom-6 right-0 text-[10px] font-bold text-slate-900">100%</div>
  </div>
</div>
```

That means that if you don’t want the lighter and darker shades of a given color to look washed out, you need to increase the saturation as the lightness gets further away from 50%.

```html
<!-- Saturation Curve Graph -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative w-80 h-64 border-l border-b border-slate-300">
    <!-- Grid Lines (Same) -->
    <div class="absolute inset-0 grid grid-cols-10 grid-rows-6">
      <div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div><div class="border-r border-slate-100"></div>
      <div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div><div class="border-b border-slate-100 col-span-10"></div>
    </div>

    <!-- Data Points (Curved) -->
    <div class="absolute top-[10%] left-[10%] w-4 h-4 rounded-full bg-[#0f172a] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[30%] left-[25%] w-4 h-4 rounded-full bg-[#1e3a8a] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[45%] left-[40%] w-4 h-4 rounded-full bg-[#3b82f6] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[50%] left-[55%] w-4 h-4 rounded-full bg-[#60a5fa] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[45%] left-[70%] w-4 h-4 rounded-full bg-[#93c5fd] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[30%] left-[85%] w-4 h-4 rounded-full bg-[#bfdbfe] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>
    <div class="absolute top-[10%] left-[100%] w-4 h-4 rounded-full bg-[#eff6ff] transform -translate-x-1/2 -translate-y-1/2 border border-white shadow-sm"></div>

    <!-- Labels (Same) -->
    <div class="absolute -left-8 top-0 text-[10px] font-bold text-slate-900">100%</div>
    <div class="absolute -left-8 top-1/2 text-[10px] font-bold text-slate-500 transform -rotate-90 origin-right translate-x-4 -translate-y-12">SATURATION</div>
    <div class="absolute -left-8 bottom-0 text-[10px] font-bold text-slate-900">0</div>
    
    <div class="absolute -bottom-6 left-0 text-[10px] font-bold text-slate-900">0</div>
    <div class="absolute -bottom-6 left-1/2 text-[10px] font-bold text-slate-500 transform -translate-x-1/2">LIGHTNESS</div>
    <div class="absolute -bottom-6 right-0 text-[10px] font-bold text-slate-900">100%</div>
  </div>
</div>
```

