You might use a smaller shadow for something like a button, where you want the user to notice it but don’t want it to dominate the page:

```html
<!-- Small Shadow Example -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <div class="w-1/2 border border-slate-200 shadow-sm rounded-lg overflow-hidden bg-slate-50">
    <div class="bg-white border-b border-slate-200 p-4 flex justify-end space-x-4">
      <div class="text-slate-400 font-bold tracking-widest text-[10px] mt-1">•••</div>
      <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-8 h-8 rounded-full bg-slate-200">
    </div>
    <div class="p-8 flex items-center justify-end space-x-4">
      <button class="text-slate-500 font-bold text-sm">Preview</button>
      <!-- Button without shadow -->
      <button class="bg-[#5c9ce6] text-white font-bold py-2 px-6 rounded text-sm">Publish</button>
    </div>
  </div>

  <div class="w-1/2 border border-slate-200 shadow-sm rounded-lg overflow-hidden bg-slate-50 relative">
    <div class="bg-white border-b border-slate-200 p-4 flex justify-end space-x-4">
      <div class="text-slate-400 font-bold tracking-widest text-[10px] mt-1">•••</div>
      <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-8 h-8 rounded-full bg-slate-200">
    </div>
    <div class="p-8 flex items-center justify-end space-x-4">
      <button class="text-slate-500 font-bold text-sm">Preview</button>
      <!-- Button with shadow -->
      <button class="bg-[#5c9ce6] text-white font-bold py-2 px-6 rounded text-sm shadow-sm" style="box-shadow: 0 1px 3px hsla(0,0%,0%,.2);">Publish</button>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[-20px] right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: 0 1px 3px hsla(0,0%,.2);
    </div>
    <div class="absolute bottom-[28px] right-[50px]">
      <div class="w-px h-8 bg-red-300"></div>
    </div>
  </div>

</div>
```

Medium shadows are useful for things like dropdowns; elements that need to sit a bit further above the rest of the UI:

```html
<!-- Medium Shadow Example -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <div class="w-1/2 bg-slate-100 p-8 relative h-96 overflow-hidden border border-slate-200 rounded-lg">
    <!-- Navbar -->
    <div class="flex items-center justify-end mb-4">
      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-8 h-8 rounded-full mr-4 border-2 border-white">
      <button class="bg-[#206bc4] text-white text-xs font-bold py-1.5 px-4 rounded shadow-sm">NEW POST</button>
    </div>

    <!-- Dropdown (No Shadow) -->
    <div class="bg-white rounded border border-slate-200 w-64 absolute right-24 top-16 z-10">
      <div class="p-4 border-b border-slate-100">
        <div class="font-bold text-sm text-slate-900">James Chaparro</div>
        <div class="text-xs text-slate-500">@jameschaparro</div>
      </div>
      <div class="py-2">
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Do not disturb mode</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Set a status</a>
      </div>
      <div class="border-t border-slate-100 py-2">
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Notification preferences</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Profile & account</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Help & Feedback</a>
      </div>
      <div class="border-t border-slate-100 py-2">
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Team admin panel</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Sign out</a>
      </div>
    </div>
  </div>

  <div class="w-1/2 bg-slate-100 p-8 relative h-96 overflow-hidden border border-slate-200 rounded-lg">
    <!-- Navbar -->
    <div class="flex items-center justify-end mb-4">
      <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-8 h-8 rounded-full mr-4 border-2 border-white">
      <button class="bg-[#206bc4] text-white text-xs font-bold py-1.5 px-4 rounded shadow-sm">NEW POST</button>
    </div>

    <!-- Dropdown (With Shadow) -->
    <div class="bg-white rounded border border-slate-200 w-64 absolute right-24 top-16 z-10 shadow-lg" style="box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);">
      <!-- (Content same as above) -->
      <div class="absolute -top-1 right-4 w-3 h-3 bg-white border-t border-l border-slate-200 transform rotate-45"></div>
      <div class="p-4 border-b border-slate-100">
        <div class="font-bold text-sm text-slate-900">James Chaparro</div>
        <div class="text-xs text-slate-500">@jameschaparro</div>
      </div>
      <div class="py-2">
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Do not disturb mode</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Set a status</a>
      </div>
      <div class="border-t border-slate-100 py-2">
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Notification preferences</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Profile & account</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Help & Feedback</a>
      </div>
      <div class="border-t border-slate-100 py-2">
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Team admin panel</a>
        <a href="#" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50">Sign out</a>
      </div>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[-20px] right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: 0 4px 6px hsla(0,0%,.1);
    </div>
    <div class="absolute bottom-[20px] right-[120px]">
      <div class="w-px h-8 bg-red-300"></div>
    </div>
  </div>

</div>
```

