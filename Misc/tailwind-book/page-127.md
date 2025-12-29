Instead, emphasize most links in a more subtle way, like by just using a heavier font weight or darker color.

```html
<!-- Subtle Link Treatment -->
<div class="flex space-x-6 overflow-hidden max-w-4xl mx-auto p-8">
  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Violinist" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">5:45</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">Violinist stuns pedestrians with an electrifying...</h3>
    <a href="#" class="text-[10px] text-slate-500 font-bold block mb-1 hover:text-slate-900">Sophie Price</a>
    <div class="text-[10px] text-slate-500">12K views • 8 months ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1516961642265-531546e84af2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Glass blowing" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">3:30</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">Artisan glass blowing artist makes incredible creations</h3>
    <a href="#" class="text-[10px] text-slate-500 font-bold block mb-1 hover:text-slate-900">Museum of Glass</a>
    <div class="text-[10px] text-slate-500">756K views • 2 years ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Baking bread" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">8:21</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">How to make a perfect loaf of bread from scratch</h3>
    <a href="#" class="text-[10px] text-slate-500 font-bold block mb-1 hover:text-slate-900">Bread Masters</a>
    <div class="text-[10px] text-slate-500">3M views • 4 months ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1519861531473-920026393112?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Basketball" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">14:02</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">Man makes 100 free throws not missing a single one</h3>
    <a href="#" class="text-[10px] text-slate-500 font-bold block mb-1 hover:text-slate-900">Free Throw God</a>
    <div class="text-[10px] text-slate-500">104K views • 1 month ago</div>
  </div>
</div>
```

Some links might not even need to be emphasized by default at all. If you’ve got links in your interface that are really ancillary and not part of the main path a user takes through the application, consider adding an underline or changing the color *only on hover*.

```html
<!-- Hover-only Links -->
<div class="flex space-x-6 overflow-hidden max-w-4xl mx-auto p-8 border-t border-slate-100">
  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Violinist" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">5:45</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">Violinist stuns pedestrians with an electrifying...</h3>
    <a href="#" class="text-[10px] text-slate-500 block mb-1 hover:underline">Sophie Price</a>
    <div class="text-[10px] text-slate-500">12K views • 8 months ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1516961642265-531546e84af2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Glass blowing" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">3:30</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">Artisan glass blowing artist makes incredible creations</h3>
    <a href="#" class="text-[10px] text-slate-500 block mb-1 hover:underline">Museum of Glass</a>
    <div class="text-[10px] text-slate-500">756K views • 2 years ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Baking bread" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">8:21</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">How to make a perfect loaf of bread from scratch</h3>
    <a href="#" class="text-[10px] text-slate-500 block mb-1 hover:underline decoration-slate-500">Bread Masters</a>
    <div class="text-[10px] text-slate-500">3M views • 4 months ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1519861531473-920026393112?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Basketball" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">14:02</span>
    </div>
    <h3 class="text-xs font-bold text-slate-900 mb-1 cursor-pointer hover:underline">Man makes 100 free throws not missing a single one</h3>
    <a href="#" class="text-[10px] text-slate-500 block mb-1 hover:underline">Free Throw God</a>
    <div class="text-[10px] text-slate-500">104K views • 1 month ago</div>
  </div>
</div>
```

They’ll still be discoverable to any users who think to try, but won’t compete for attention with more important actions on the page.

