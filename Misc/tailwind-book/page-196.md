consideration it’s easy for overlapping images to clash.

```html
<!-- Overlapping Images Clash -->
<div class="space-x-12 max-w-4xl mx-auto p-12 bg-white flex justify-center">
  
  <!-- Bad: No Border -->
  <div class="bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden w-64">
    <div class="h-24 bg-slate-200 relative">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Mountain" class="absolute inset-0 w-full h-full object-cover">
    </div>
    <div class="px-4 pb-4">
      <div class="flex justify-between items-end -mt-6 mb-4">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-12 h-12 rounded-full border-2 border-white shadow-sm">
        <button class="text-blue-500 hover:text-blue-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
        </button>
      </div>
      <div class="mb-4">
        <h3 class="text-sm font-bold text-slate-900">Cait Genevieve</h3>
        <p class="text-xs text-slate-500">New York, NY</p>
      </div>
      
      <p class="text-xs font-bold text-slate-500 mb-2">7 Followers you know</p>
      <div class="flex -space-x-2 overflow-hidden">
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full" src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
      </div>
    </div>
  </div>

  <!-- Good: Invisible Border -->
  <div class="bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden w-64 relative">
    <div class="h-24 bg-slate-200 relative">
      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Mountain" class="absolute inset-0 w-full h-full object-cover">
    </div>
    <div class="px-4 pb-4 relative z-10">
      <div class="flex justify-between items-end -mt-6 mb-4">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-12 h-12 rounded-full border-2 border-white shadow-sm bg-white">
        <button class="text-blue-500 hover:text-blue-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
        </button>
      </div>
      <div class="mb-4">
        <h3 class="text-sm font-bold text-slate-900">Cait Genevieve</h3>
        <p class="text-xs text-slate-500">New York, NY</p>
      </div>
      
      <p class="text-xs font-bold text-slate-500 mb-2">7 Followers you know</p>
      <div class="flex -space-x-2 overflow-hidden">
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
        <img class="inline-block h-6 w-6 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt=""/>
      </div>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[-20px] left-8 text-[10px] font-mono text-slate-500">border: 4px solid #FFFFFF;</div>
    <div class="absolute bottom-[28px] left-[40px] w-px h-8 bg-red-300"></div>
  </div>

</div>
```

A simple trick for avoiding this is to give the images an “invisible border” — one that matches the background color — so there’s always a bit of a gap between images:

You’ll still create the appearance of layers but with none of the ugly clashing.

