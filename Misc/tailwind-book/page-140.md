**Lightness** is just what it sounds like — it measures how close a color is to black or to white. 0% lightness is pure black, 100% lightness is pure white, and 50% lightness is a pure color at the given hue.

```html
<!-- Lightness Scale -->
<div class="flex flex-col items-center p-12 bg-white">
  <div class="w-full max-w-md bg-gradient-to-r from-black via-blue-500 to-white h-4 rounded-full mb-8 relative border border-slate-200">
    <!-- Markers -->
    <div class="absolute bottom-0 left-0 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-1/4 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-1/2 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-3/4 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 right-0 w-px h-6 bg-slate-300 translate-y-full"></div>
  </div>

  <div class="flex justify-between w-full max-w-md text-center">
    <div>
      <div class="w-8 h-8 bg-black rounded mx-auto mb-2 border border-slate-200"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 100%</div>
      <div class="text-[10px] font-bold text-slate-900">L 0%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#004080] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 100%</div>
      <div class="text-[10px] font-bold text-slate-900">L 25%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#3b82f6] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 100%</div>
      <div class="text-[10px] font-bold text-slate-900">L 50%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#9ec2ff] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 100%</div>
      <div class="text-[10px] font-bold text-slate-900">L 75%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-white rounded mx-auto mb-2 border border-slate-200"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 100%</div>
      <div class="text-[10px] font-bold text-slate-900">L 100%</div>
    </div>
  </div>
</div>
```

### HSL vs. HSB

Don’t confuse HSL for HSB — *lightness* in HSL is not the same than *brightness* in HSB.

In HSB, 0% brightness is always black, but 100% brightness is only white when the saturation is 0%. When saturation is 100%, 100% brightness in HSB is the same as 100% saturation and 50% lightness in HSL.

```html
<!-- HSB vs HSL Comparison -->
<div class="flex justify-center space-x-12 p-12 bg-white">
  
  <!-- HSB -->
  <div class="flex flex-col items-center">
    <div class="text-xs font-bold text-slate-900 mb-2">HSB</div>
    <div class="text-[10px] text-slate-500 uppercase tracking-wider mb-4">Saturation</div>
    
    <div class="w-64 h-48 bg-gradient-to-r from-white to-[#0000ff] relative border border-slate-200">
      <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
      <!-- Marker -->
      <div class="absolute top-0 right-0 w-4 h-4 bg-white rounded-full border-2 border-[#3b82f6] transform translate-x-1/2 -translate-y-1/2 shadow-sm"></div>
    </div>
    
    <div class="flex items-center w-full mt-4">
      <div class="text-[10px] text-slate-500 uppercase tracking-wider transform -rotate-90 origin-left translate-y-16 -translate-x-12 absolute">Brightness</div>
      <div class="h-4 w-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full"></div>
    </div>
    <div class="text-[10px] text-slate-500 uppercase tracking-wider mt-2">Hue</div>
  </div>

  <!-- HSL -->
  <div class="flex flex-col items-center">
    <div class="text-xs font-bold text-slate-900 mb-2">HSL</div>
    <div class="text-[10px] text-slate-500 uppercase tracking-wider mb-4">Saturation</div>
    
    <div class="w-64 h-48 bg-gradient-to-r from-gray-500 to-[#3b82f6] relative border border-slate-200">
      <div class="absolute inset-0 bg-gradient-to-t from-black via-transparent to-white"></div>
      <!-- Marker -->
      <div class="absolute top-1/2 right-0 w-4 h-4 bg-white rounded-full border-2 border-[#3b82f6] transform translate-x-1/2 -translate-y-1/2 shadow-sm"></div>
    </div>
    
    <div class="flex items-center w-full mt-4">
      <div class="text-[10px] text-slate-500 uppercase tracking-wider transform -rotate-90 origin-left translate-y-16 -translate-x-12 absolute">Lightness</div>
      <div class="h-4 w-full bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-full"></div>
    </div>
    <div class="text-[10px] text-slate-500 uppercase tracking-wider mt-2">Hue</div>
  </div>

</div>
```

