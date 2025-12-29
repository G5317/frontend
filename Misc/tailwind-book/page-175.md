### Simulating light in a user interface

If you want an element to appear raised or inset, first figure out what *profile* you want that element to have, then mimic how a light source would interact with that shape.

### Raised elements

For example, say you had a button and you wanted it to feel raised off of the page, with perfectly flat edges on the top and bottom:

```html
<!-- Raised Button Profile -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Before Adding Depth</div>
    <div class="bg-slate-100 h-64 flex items-center justify-center rounded-lg border border-slate-200">
      <button class="bg-[#5c7cfa] text-white font-bold py-3 px-6 rounded text-sm">Create Account</button>
    </div>
  </div>

  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Desired Profile</div>
    <div class="h-64 flex items-center justify-center border border-slate-200 rounded-lg relative overflow-hidden">
      <!-- Profile Side View -->
      <div class="w-2 h-16 bg-[#5c7cfa]"></div>
      <!-- Background Line -->
      <div class="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200"></div>
    </div>
  </div>

</div>
```

Because the top and bottom edges are both flat, it would be impossible to see both of them at the same time. People generally look slightly downward towards their screens, so for the most natural look, reveal a little bit of the top edge and hide the bottom edge.

Since the top edge is facing upward, make it slightly lighter than the face of

