# Use shadows to convey elevation

Shadows can be more than just a flashy effect — used thoughtfully, they let you position elements on a virtual z-axis to create a meaningful sense of depth.

Small shadows with a tight blur radius make an element feel only slightly raised off of the background, while larger shadows with a higher blur radius make an element feel much closer to the user:

```html
<!-- Shadow Depth Demonstration -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Front View</div>
    <div class="bg-slate-100 h-64 flex flex-col items-center justify-center space-y-8 rounded-lg border border-slate-200">
      <div class="w-32 h-12 bg-white rounded shadow-sm"></div>
      <div class="w-32 h-12 bg-white rounded shadow-xl"></div>
    </div>
  </div>

  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Profile View</div>
    <div class="bg-slate-100 h-64 flex items-center justify-center rounded-lg border border-slate-200 relative">
      <!-- Axis Lines -->
      <div class="absolute bottom-16 left-12 h-32 w-px bg-slate-800"></div>
      <div class="absolute bottom-16 left-12 h-px w-20 bg-slate-800"></div>
      
      <!-- Labels -->
      <div class="absolute bottom-16 left-8 text-[10px] font-bold text-slate-500 transform -rotate-90 origin-bottom-right">INTERFACE</div>
      <div class="absolute bottom-10 left-16 text-[10px] font-bold text-slate-500">Z-INDEX</div>

      <!-- Elements -->
      <div class="absolute top-[88px] left-[52px] w-2 h-12 bg-white shadow-sm"></div>
      <div class="absolute top-[152px] left-[60px] w-2 h-12 bg-white shadow-md"></div>
    </div>
  </div>

</div>
```

The closer something feels to the user, the more it will attract their focus.

