Hue is measured in degrees, where 0° is red, 120° is green, and 240° is blue.

```html
<!-- Hue Color Wheel -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative w-64 h-64">
    <!-- Simulated Gradient Ring -->
    <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ff0000" />
          <stop offset="16%" stop-color="#ffff00" />
          <stop offset="33%" stop-color="#00ff00" />
          <stop offset="50%" stop-color="#00ffff" />
          <stop offset="66%" stop-color="#0000ff" />
          <stop offset="83%" stop-color="#ff00ff" />
          <stop offset="100%" stop-color="#ff0000" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="40" stroke="url(#gradient)" stroke-width="12" fill="none" />
    </svg>
    
    <!-- Labels -->
    <div class="absolute top-0 left-1/2 transform -translate-x-1/2 -mt-2 text-xs font-bold">0°</div>
    <div class="absolute top-[15%] right-[15%] text-xs font-bold">30°</div>
    <div class="absolute top-1/2 right-0 transform translate-x-1/2 -mt-2 text-xs font-bold">90°</div>
    <div class="absolute bottom-[15%] right-[15%] text-xs font-bold">120°</div>
    <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 mb-2 text-xs font-bold">180°</div>
    <div class="absolute bottom-[15%] left-[15%] text-xs font-bold">210°</div>
    <div class="absolute top-1/2 left-0 transform -translate-x-1/2 -mt-2 text-xs font-bold">270°</div>
    <div class="absolute top-[15%] left-[15%] text-xs font-bold">330°</div>
  </div>
</div>
```

**Saturation** is how colorful or vivid a color looks. 0% saturation is grey (*no color*), and 100% saturation is vibrant and intense.

```html
<!-- Saturation Scale -->
<div class="flex flex-col items-center p-12 bg-white">
  <div class="w-full max-w-md bg-gradient-to-r from-gray-400 to-blue-500 h-4 rounded-full mb-8 relative">
    <!-- Markers -->
    <div class="absolute bottom-0 left-0 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-1/4 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-1/2 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-3/4 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 right-0 w-px h-6 bg-slate-300 translate-y-full"></div>
  </div>

  <div class="flex justify-between w-full max-w-md text-center">
    <div>
      <div class="w-8 h-8 bg-gray-400 rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 0%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#8ca6bf] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 25%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#608cb3] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 50%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#3b7dad] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 75%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#3b82f6] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 100%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
  </div>
</div>
```

Without saturation, hue is irrelevant — rotating the hue when saturation is 0% doesn’t actually change the color at all.

```html
<!-- Zero Saturation Comparison -->
<div class="flex justify-center space-x-12 p-12 bg-white items-center">
  
  <div class="flex items-center space-x-4">
    <div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 100%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
    <div class="w-12 h-12 rounded bg-[#3b82f6]"></div>
    <div class="w-8 h-px bg-red-300 relative">
      <div class="absolute right-0 -top-1 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-red-300"></div>
    </div>
    <div class="w-12 h-12 rounded bg-gray-500"></div>
    <div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] font-bold text-slate-900">S 0%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
  </div>

  <div class="flex items-center space-x-4">
    <div>
      <div class="text-[10px] text-slate-500">H 320</div>
      <div class="text-[10px] font-bold text-slate-900">S 100%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
    <div class="w-12 h-12 rounded bg-[#ec4899]"></div>
    <div class="w-8 h-px bg-red-300 relative">
      <div class="absolute right-0 -top-1 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-red-300"></div>
    </div>
    <div class="w-12 h-12 rounded bg-gray-500"></div>
    <div>
      <div class="text-[10px] text-slate-500">H 320</div>
      <div class="text-[10px] font-bold text-slate-900">S 0%</div>
      <div class="text-[10px] text-slate-500">L 50%</div>
    </div>
  </div>

</div>
```

