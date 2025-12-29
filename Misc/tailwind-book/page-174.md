Now take a look at the panelling on this cabinet:

```html
<!-- Inset Panel Illustration -->
<div class="max-w-2xl mx-auto p-12 bg-white flex flex-col items-center">
  <div class="relative w-full h-48 overflow-hidden rounded-lg mb-8">
    <img src="https://images.unsplash.com/photo-1556912173-3db996e16b8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Cabinet Detail" class="w-full h-full object-cover">
  </div>

  <div class="flex items-center space-x-12">
    <!-- Diagram -->
    <div class="relative w-32 h-48">
      <!-- Light Source -->
      <div class="absolute -top-8 right-0 w-8 h-8 rounded-full border border-slate-400"></div>
      <div class="absolute -top-4 right-4 w-px h-8 bg-slate-300 transform -rotate-45"></div>
      
      <!-- Panel Profile (Inset) -->
      <div class="absolute bottom-0 left-8 w-8 h-32 bg-slate-400"></div> <!-- Main body -->
      
      <!-- Top Bevel (Shadow) -->
      <div class="absolute bottom-[96px] left-8 w-8 h-px bg-slate-600"></div>
      
      <!-- Dotted Lines -->
      <div class="absolute top-16 right-4 w-px h-16 border-l border-dashed border-slate-400 transform rotate-[35deg] origin-top-right"></div>
      <div class="absolute top-12 right-4 w-px h-40 border-l border-dashed border-slate-400 transform rotate-[15deg] origin-top-right"></div>

      <!-- Labels -->
      <div class="absolute top-0 right-[-100px] text-xs text-slate-600">Light source</div>
      <div class="absolute top-20 right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-300 mr-2"></div>
        <span class="text-[10px] text-slate-500 w-32 leading-tight">Gets least amount of light</span>
      </div>
      <div class="absolute bottom-12 right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-300 mr-2"></div>
        <span class="text-[10px] text-slate-500 w-32 leading-tight">Gets most amount of light</span>
      </div>
    </div>
  </div>
</div>
```

In this case it’s clear that the panels are *inset* because there’s a shadow at the top indicating that the lip above is blocking the light, and the bottom edge is lighter, indicating that it’s angled upward.

To create this same sense of depth in your designs, all you need to do is mimic the way light affects things in the real world.

