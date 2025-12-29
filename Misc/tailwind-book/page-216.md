### Prevent background bleed

When a user provides an image with a background color that’s similar to the background in your UI, the image and the background can bleed together, causing the image to lose its shape.

```html
<!-- Background Bleed Problem -->
<div class="max-w-4xl mx-auto bg-white p-12 overflow-hidden">
  <div class="flex space-x-8">
    <!-- Chat List -->
    <div class="w-1/2 border border-slate-200 rounded-lg overflow-hidden">
      <div class="divide-y divide-slate-100">
        <div class="p-4 flex space-x-4 bg-white">
          <!-- White background image on white background -->
          <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Kyle Rivera" class="w-12 h-12 rounded-full object-cover bg-white">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-bold text-slate-900 truncate">Kyle Rivera</h3>
              <span class="text-xs text-slate-500">6:42 PM</span>
            </div>
            <p class="text-xs text-slate-500 truncate">Sure! 8:30pm works great</p>
          </div>
        </div>

        <div class="p-4 flex space-x-4 bg-white">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Rose Peterson" class="w-12 h-12 rounded-full object-cover">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-bold text-slate-900 truncate">Rose Peterson</h3>
              <div class="flex items-center text-blue-500 text-xs">
                <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"></path></svg>
                <span>Sun</span>
              </div>
            </div>
            <p class="text-xs text-slate-500 truncate">That's really funny! Did you see the photo of Matt?</p>
          </div>
        </div>

        <div class="p-4 flex space-x-4 bg-white">
          <!-- White background image -->
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Will Pearson" class="w-12 h-12 rounded-full object-cover bg-white">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-bold text-slate-900 truncate">Will Pearson</h3>
              <span class="text-xs text-slate-500">Wed</span>
            </div>
            <p class="text-xs text-slate-500 truncate">What was the name of that song you played the other night?</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Message Thread (White BG Avatar on White BG) -->
    <div class="w-1/2">
      <div class="space-y-6">
        <div class="flex space-x-3">
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Laura" class="w-8 h-8 rounded-full">
          <div>
            <div class="flex items-baseline space-x-2">
              <span class="text-xs font-bold text-[#206bc4]">Laura Matthews</span>
            </div>
            <p class="text-xs text-slate-600 mt-1">But fleece is what I am after</p>
            <p class="text-xs text-slate-600 mt-1">A pull over is nice. I don't know if they have any nice v necks.</p>
            <p class="text-xs text-slate-600 mt-1">I didn't really look but I can</p>
          </div>
        </div>

        <div class="flex space-x-3">
          <!-- White BG Avatar -->
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Michael" class="w-8 h-8 rounded-full bg-white">
          <div>
            <div class="flex items-baseline space-x-2">
              <span class="text-xs font-bold text-[#206bc4]">Michael Henry</span>
            </div>
            <p class="text-xs text-slate-600 mt-1">They only have large sizes available</p>
            <p class="text-xs text-slate-600 mt-1">I'm pretty sure you're a medium? Amirite?</p>
            <p class="text-xs text-slate-600 mt-1">Did you like that one vest I showed you?</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <div class="relative mt-8">
    <div class="text-center text-xs text-slate-500">Poor Contrast</div>
    <div class="absolute -top-24 left-1/4 w-px h-24 bg-red-300 transform -translate-x-1/2"></div>
    <div class="absolute -top-32 left-1/2 w-px h-32 bg-red-300 transform translate-x-12"></div>
  </div>
</div>
```

Instead of trying to solve this with a border, try using a subtle inner box shadow:

```html
<!-- Inner Shadow Solution -->
<div class="flex space-x-12 justify-center p-12 bg-white">
  
  <!-- With Border (Bad) -->
  <div class="w-64 border border-slate-200 rounded-lg p-6">
    <div class="flex space-x-4 mb-6">
      <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Kyle" class="w-12 h-12 rounded-full border border-slate-200">
      <div>
        <h3 class="text-sm font-bold text-slate-900">Kyle Rivera</h3>
        <p class="text-xs text-slate-500">Sure! 8:30pm works great</p>
      </div>
    </div>
    
    <div class="flex space-x-4">
      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Rose" class="w-12 h-12 rounded-full border border-slate-200">
      <div>
        <h3 class="text-sm font-bold text-slate-900">Rose Peterson</h3>
        <p class="text-xs text-slate-500">That's really funny! Did you see the photo of Matt?</p>
      </div>
    </div>
    
    <div class="mt-8 text-center">
      <code class="text-[10px] bg-slate-100 p-1 rounded">border: 1px solid hsl(210, 16%, 93%);</code>
    </div>
  </div>

  <!-- With Inner Shadow (Good) -->
  <div class="w-64 border border-slate-200 rounded-lg p-6">
    <div class="flex space-x-4 mb-6">
      <img src="https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Kyle" class="w-12 h-12 rounded-full shadow-inner ring-1 ring-black/5" style="box-shadow: inset 0 0 0 1px rgba(0,0,0,0.1);">
      <div>
        <h3 class="text-sm font-bold text-slate-900">Kyle Rivera</h3>
        <p class="text-xs text-slate-500">Sure! 8:30pm works great</p>
      </div>
    </div>
    
    <div class="flex space-x-4">
      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Rose" class="w-12 h-12 rounded-full shadow-inner ring-1 ring-black/5" style="box-shadow: inset 0 0 0 1px rgba(0,0,0,0.1);">
      <div>
        <h3 class="text-sm font-bold text-slate-900">Rose Peterson</h3>
        <p class="text-xs text-slate-500">That's really funny! Did you see the photo of Matt?</p>
      </div>
    </div>

    <div class="mt-8 text-center">
      <code class="text-[10px] bg-slate-100 p-1 rounded">box-shadow: inset 0 0 0 1px rgba(0,0,0,0.1);</code>
    </div>
  </div>

</div>
```

