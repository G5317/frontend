Start by defining your smallest shadow and your largest shadow, then fill in the middle with shadows that increase in size pretty linearly:

```html
<!-- Shadow Scale System -->
<div class="flex justify-center space-x-4 p-12 bg-white relative">
  <div class="w-24 h-24 bg-white rounded-lg shadow border border-slate-100 flex items-center justify-center">
    <div class="absolute -top-8 text-[10px] font-mono text-slate-500 text-center w-32">0 1px 3px hsla(0,0%,.2);</div>
    <div class="absolute -top-2 w-px h-6 bg-red-300"></div>
  </div>
  
  <div class="w-24 h-24 bg-white rounded-lg shadow-md border border-slate-100 flex items-center justify-center">
    <div class="absolute -bottom-8 text-[10px] font-mono text-slate-500 text-center w-32">0 4px 6px hsla(0,0%,.2);</div>
    <div class="absolute -bottom-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg shadow-lg border border-slate-100 flex items-center justify-center">
    <div class="absolute -top-8 text-[10px] font-mono text-slate-500 text-center w-32">0 5px 15px hsla(0,0%,.2);</div>
    <div class="absolute -top-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg shadow-xl border border-slate-100 flex items-center justify-center">
    <div class="absolute -bottom-8 text-[10px] font-mono text-slate-500 text-center w-32">0 10px 24px hsla(0,0%,.2);</div>
    <div class="absolute -bottom-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg shadow-2xl border border-slate-100 flex items-center justify-center">
    <div class="absolute -top-8 text-[10px] font-mono text-slate-500 text-center w-32">0 15px 35px hsla(0,0%,.2);</div>
    <div class="absolute -top-2 w-px h-6 bg-red-300"></div>
  </div>
</div>
```

### Combining shadows with interaction

Shadows aren’t only useful for positioning elements on the z-axis statically; they’re a great way to provide visual cues to the user as they interact with elements, too.

For example, say you had a list of items where the user could click and drag each item to sort them. Adding a shadow to an item when a user clicks it makes it feel like it pops forward above the other items in the list, and makes it clear to the user that they can drag it:

```html
<!-- Drag and Drop Shadow Interaction -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 rounded-lg">
  <div class="bg-white rounded shadow-sm border border-slate-200 overflow-hidden">
    <div class="p-4 border-b border-slate-100 flex items-center text-slate-400">
      <svg class="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
      <span class="text-sm">Filter</span>
    </div>
    
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex px-6 py-3 bg-slate-50 border-b border-slate-100">
      <div class="w-1/2">Title</div>
      <div class="w-1/4">Artist</div>
      <div class="w-1/4 text-right">Added</div>
    </div>

    <div>
      <!-- Item 1 -->
      <div class="flex items-center px-6 py-4 border-b border-slate-100 bg-white">
        <div class="text-slate-300 mr-4 cursor-move">+</div>
        <div class="w-1/2 text-sm font-medium text-slate-600">Kerala</div>
        <div class="w-1/4 text-sm text-slate-500">Bonobo</div>
        <div class="w-1/4 text-sm text-slate-500 text-right">2 min ago</div>
      </div>

      <!-- Item 2 (Being Dragged) -->
      <div class="flex items-center px-6 py-4 bg-white shadow-lg relative z-10 transform scale-[1.02] border border-slate-200 rounded my-1">
        <div class="text-slate-400 mr-4 cursor-move">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path></svg>
        </div>
        <div class="w-1/2 text-sm font-medium text-slate-900">Blush</div>
        <div class="w-1/4 text-sm text-slate-600">Leon Vynehall</div>
        <div class="w-1/4 text-sm text-slate-600 text-right">4 days ago</div>
      </div>

      <!-- Item 3 -->
      <div class="flex items-center px-6 py-4 border-b border-slate-100 bg-white">
        <div class="text-slate-300 mr-4 cursor-move">+</div>
        <div class="w-1/2 text-sm font-medium text-slate-600">Bad Kingdom</div>
        <div class="w-1/4 text-sm text-slate-500">Moderat</div>
        <div class="w-1/4 text-sm text-slate-500 text-right">6 days ago</div>
      </div>

      <!-- Item 4 -->
      <div class="flex items-center px-6 py-4 bg-white">
        <div class="text-slate-300 mr-4 cursor-move">+</div>
        <div class="w-1/2 text-sm font-medium text-slate-600">Fewer Locks</div>
        <div class="w-1/4 text-sm text-slate-500">Affelaye</div>
        <div class="w-1/4 text-sm text-slate-500 text-right">6 days ago</div>
      </div>
    </div>
  </div>
</div>
```

