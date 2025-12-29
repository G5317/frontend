### Using solid shadows

Another way to communicate depth in a flat design is to use short, vertically offset shadows with no blur radius at all.

```html
<!-- Solid Shadows Example -->
<div class="max-w-3xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="relative w-full max-w-lg">
    <h2 class="text-xl font-bold text-slate-900 mb-6">Shopping Cart</h2>
    
    <div class="space-y-4">
      <!-- Item 1 -->
      <div class="bg-white border border-slate-200 p-4 flex items-center shadow-sm" style="box-shadow: 0 3px 0 hsl(220, 7%, 83%);">
        <img src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Chair" class="w-16 h-16 object-cover rounded mr-4">
        <div class="flex-1">
          <h3 class="font-bold text-slate-900 text-sm">Eleanor Chair</h3>
          <p class="text-xs text-slate-500">Armchair</p>
        </div>
        <div class="flex items-center space-x-4">
          <div class="flex items-center border border-slate-200 rounded">
            <button class="px-2 text-slate-400 font-bold">-</button>
            <input type="text" value="1" class="w-8 text-center text-sm border-none p-1 text-slate-700">
            <button class="px-2 text-slate-400 font-bold">+</button>
          </div>
          <div class="font-bold text-slate-900 text-sm w-16 text-right">$429.00</div>
          <button class="text-slate-400 hover:text-slate-600 font-bold">×</button>
        </div>
      </div>

      <!-- Item 2 -->
      <div class="bg-white border border-slate-200 p-4 flex items-center shadow-sm" style="box-shadow: 0 3px 0 hsl(220, 7%, 83%);">
        <img src="https://images.unsplash.com/photo-1540574163026-643ea20ade25?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Sofa" class="w-16 h-16 object-cover rounded mr-4">
        <div class="flex-1">
          <h3 class="font-bold text-slate-900 text-sm">Gilroy Night Stand</h3>
          <p class="text-xs text-slate-500">Tables</p>
        </div>
        <div class="flex items-center space-x-4">
          <div class="flex items-center border border-slate-200 rounded">
            <button class="px-2 text-slate-400 font-bold">-</button>
            <input type="text" value="1" class="w-8 text-center text-sm border-none p-1 text-slate-700">
            <button class="px-2 text-slate-400 font-bold">+</button>
          </div>
          <div class="font-bold text-slate-900 text-sm w-16 text-right">$79.00</div>
          <button class="text-slate-400 hover:text-slate-600 font-bold">×</button>
        </div>
      </div>

      <!-- Item 3 -->
      <div class="bg-white border border-slate-200 p-4 flex items-center shadow-sm" style="box-shadow: 0 3px 0 hsl(220, 7%, 83%);">
        <!-- (Magnified Highlight) -->
        <div class="absolute left-[-20px] top-[140px] w-32 h-32 bg-white rounded-full border-4 border-white shadow-xl flex items-center justify-center overflow-hidden z-10">
          <div class="relative w-full h-full bg-[#f1f5f9] flex items-center justify-center">
             <div class="w-full h-1/2 bg-white border-b border-slate-200 absolute top-0" style="box-shadow: 0 12px 0 hsl(220, 7%, 83%);"></div>
             <!-- Measurement Line -->
             <div class="absolute top-[50%] left-4 h-[12px] border-l border-red-500"></div>
             <div class="absolute top-[50%] left-4 w-4 h-px bg-red-500"></div>
             <div class="absolute top-[calc(50%+12px)] left-4 w-4 h-px bg-red-500"></div>
          </div>
        </div>

        <img src="https://images.unsplash.com/photo-1513506003011-3b03c80165bd?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Lamp" class="w-16 h-16 object-cover rounded mr-4">
        <div class="flex-1">
          <h3 class="font-bold text-slate-900 text-sm">Hatchling Light</h3>
          <p class="text-xs text-slate-500">Lighting</p>
        </div>
        <div class="flex items-center space-x-4">
          <div class="flex items-center border border-slate-200 rounded">
            <button class="px-2 text-slate-400 font-bold">-</button>
            <input type="text" value="1" class="w-8 text-center text-sm border-none p-1 text-slate-700">
            <button class="px-2 text-slate-400 font-bold">+</button>
          </div>
          <div class="font-bold text-slate-900 text-sm w-16 text-right">$99.00</div>
          <button class="text-slate-400 hover:text-slate-600 font-bold">×</button>
        </div>
      </div>
    </div>

    <div class="absolute bottom-12 left-12 text-[10px] font-mono text-slate-500">
      box-shadow: 0 3px 0 hsl(220, 7%, 83%);
    </div>
  </div>
</div>
```

It’s a great way to make a card or button stand off the page a little bit without sacrificing that flat aesthetic.

