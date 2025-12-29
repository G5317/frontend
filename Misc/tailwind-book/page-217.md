Borders will often clash with the colors in the image, while most people will barely even realize the shadow is there.

If you don’t like the slight “inset” look you get from using a box shadow, a semi-transparent inner border works great, too.

```html
<!-- Semi-transparent Inner Border -->
<div class="max-w-xl mx-auto bg-white border border-slate-200 shadow-sm p-12">
  
  <div class="border border-slate-200 rounded-lg p-6">
    <div class="flex space-x-4 mb-6 relative">
      <!-- Image with inner border using box-shadow -->
      <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Kyle" class="w-12 h-12 rounded-full shadow-inner relative z-10" style="box-shadow: inset 0 0 0 1px hsla(0,0%,0%,.1);">
      
      <div class="flex-1">
        <div class="flex justify-between items-baseline mb-1">
          <h3 class="text-sm font-bold text-slate-900">Kyle Rivera</h3>
          <span class="text-xs text-slate-500">6:42 PM</span>
        </div>
        <p class="text-xs text-slate-500">Sure! 8:30pm works great</p>
      </div>

      <!-- Code Highlight -->
      <div class="absolute top-[20px] left-[-20px] border-l border-b border-red-300 w-6 h-12 rounded-bl-lg"></div>
    </div>
    
    <div class="flex space-x-4">
      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Rose" class="w-12 h-12 rounded-full shadow-inner" style="box-shadow: inset 0 0 0 1px hsla(0,0%,0%,.1);">
      <div class="flex-1">
        <div class="flex justify-between items-baseline mb-1">
          <h3 class="text-sm font-bold text-slate-900">Rose Peterson</h3>
          <div class="flex items-center text-blue-500 text-xs">
            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
            <span>Sun</span>
          </div>
        </div>
        <p class="text-xs text-slate-500">That's really funny! Did you see the photo of Matt?</p>
      </div>
    </div>
  </div>

  <div class="mt-8 text-center">
    <code class="text-[10px] bg-slate-100 p-1 rounded font-mono text-slate-500">box-shadow: inset 0 0 0 1px hsla(0,0%,0%,.1);</code>
  </div>

</div>
```

