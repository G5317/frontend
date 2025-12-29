To make a color darker, rotate the hue towards the nearest dark hue — 0°, 120°, or 240°.

```html
<!-- Hue Rotation for Darkness -->
<div class="flex justify-center p-12 bg-white items-center">
  <div class="relative w-32 h-32 rounded-2xl bg-gradient-to-b from-[#ffd000] to-[#ffaa00] flex items-center justify-center shadow-lg">
    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#ffaa00]">
      <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path></svg>
    </div>
    
    <!-- Labels -->
    <div class="absolute top-0 right-[-140px] flex items-center">
      <div class="w-8 h-px bg-slate-300 mr-2"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">50</span>, 100%, 50%)</span>
    </div>
    <div class="absolute bottom-0 right-[-140px] flex items-center">
      <div class="w-8 h-px bg-slate-300 mr-2"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">32</span>, 100%, 50%)</span>
    </div>
    
    <!-- Arrow -->
    <div class="absolute right-[-20px] top-8 bottom-8 border-r border-red-300 w-4">
      <div class="absolute bottom-[-1px] -right-[3px] w-1.5 h-1.5 border-b border-r border-red-300 transform -rotate-315"></div>
    </div>
  </div>
</div>
```

This can be really useful when trying to create a palette for a light color like yellow. By gradually rotating the hue towards more of an orange as you decrease the lightness, the darker shades will feel warm and rich instead of dull and brown:

```html
<!-- Yellow Palette Comparison -->
<div class="flex flex-col space-y-8 items-center p-12 bg-white">
  
  <!-- Bad: Lightness Only (Muddy) -->
  <div class="flex space-x-4">
    <div class="w-10 h-10 rounded bg-[#333300]"></div>
    <div class="w-10 h-10 rounded bg-[#666600]"></div>
    <div class="w-10 h-10 rounded bg-[#999900]"></div>
    <div class="w-10 h-10 rounded bg-[#cccc00]"></div>
    <div class="w-10 h-10 rounded bg-[#e6e600]"></div>
    <div class="w-10 h-10 rounded bg-[#eeee33]"></div>
    <div class="w-10 h-10 rounded bg-[#f2f266]"></div>
    <div class="w-10 h-10 rounded bg-[#f7f799]"></div>
    <div class="w-10 h-10 rounded bg-[#fbfbcc]"></div>
    <div class="w-10 h-10 rounded bg-[#fffffc] border border-slate-100"></div>
  </div>

  <!-- Good: Hue Rotation (Rich) -->
  <div class="flex space-x-4">
    <div class="w-10 h-10 rounded bg-[#451a03]"></div>
    <div class="w-10 h-10 rounded bg-[#78350f]"></div>
    <div class="w-10 h-10 rounded bg-[#a16207]"></div>
    <div class="w-10 h-10 rounded bg-[#ca8a04]"></div>
    <div class="w-10 h-10 rounded bg-[#eab308]"></div>
    <div class="w-10 h-10 rounded bg-[#facc15]"></div>
    <div class="w-10 h-10 rounded bg-[#fde047]"></div>
    <div class="w-10 h-10 rounded bg-[#fef08a]"></div>
    <div class="w-10 h-10 rounded bg-[#fef9c3]"></div>
    <div class="w-10 h-10 rounded bg-[#fefce8] border border-slate-100"></div>
  </div>

</div>
```

You can of course combine these approaches too, getting some of the brightness by adjusting the hue and some from adjusting the lightness.

```html
<!-- Combined Approach Example -->
<div class="flex justify-center p-12 bg-white">
  <div class="max-w-2xl w-full h-64 rounded-xl overflow-hidden shadow-lg flex bg-[#1e3a8a] relative">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Testimonial" class="w-1/3 object-cover opacity-80 mix-blend-overlay">
    
    <div class="w-2/3 p-8 flex flex-col justify-center text-white relative z-10 bg-gradient-to-r from-[#1e3a8a]/90 to-[#1e3a8a]/0">
      <div class="text-4xl font-serif text-white/20 absolute top-6 left-6 font-bold">“</div>
      <p class="text-lg font-medium italic mb-6 relative z-10 leading-relaxed">
        I don't care what anyone says, the McDouble is the best bang-for-your-buck burger on the market. Nothing else even comes close.
      </p>
      <div class="flex items-center">
        <div class="h-px w-4 bg-[#60a5fa] mr-2"></div>
        <span class="text-xs font-bold tracking-widest uppercase text-[#93c5fd]">Tina Lannin, 121 Captions</span>
      </div>
    </div>

    <!-- Gradient Overlay -->
    <div class="absolute inset-0 bg-gradient-to-r from-[#1e3a8a] to-[#1d4ed8] opacity-90 mix-blend-multiply"></div>

    <!-- Labels -->
    <div class="absolute bottom-[-40px] left-[35%]">
      <div class="h-8 w-px bg-red-300 mx-auto mb-1"></div>
      <span class="text-[10px] font-mono text-slate-500 whitespace-nowrap">hsl(221, 49%, 33%)</span>
    </div>
    <div class="absolute bottom-[-40px] right-[25%]">
      <div class="h-12 w-px bg-red-300 mx-auto mb-1 -mt-4"></div>
      <span class="text-[10px] font-mono text-slate-500 whitespace-nowrap">hsl(194, 49%, 73%)</span>
    </div>
  </div>
</div>
```

