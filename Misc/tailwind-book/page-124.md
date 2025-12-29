### Accounting for font size

Line length isn’t the only factor in choosing the right line-height — font size has a big impact as well.

When text is small, extra line spacing is important because it makes it a lot easier for your eyes to find the next line when the text wraps.

```html
<!-- Font Size & Line Height Relationship -->
<div class="max-w-3xl mx-auto space-y-12">
  
  <!-- Bad: Small Text / Tight Leading -->
  <div class="bg-white border border-slate-200 shadow-sm p-12">
    <div class="relative">
      <p class="text-[10px] text-slate-600 leading-tight text-justify">
        Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; and especially whenever my hypos get such an upper hand of me, that it requires a strong moral principle to prevent me from deliberately stepping into the street, and methodically knocking people’s hats off—then, I account it high time to get to sea as soon as I can. This is my substitute for pistol and ball. With a philosophical flourish Cato throws himself upon his sword; I quietly take to the
      </p>
      <!-- Measurement -->
      <div class="absolute top-0 right-0 transform translate-x-full pl-2 flex items-center h-[12.5px] border-l border-red-300">
        <div class="h-px w-4 bg-red-300"></div>
        <span class="text-[10px] font-bold text-slate-900 ml-1">1.25</span>
      </div>
    </div>
  </div>

  <!-- Good: Small Text / Loose Leading -->
  <div class="bg-white border border-slate-200 shadow-sm p-12">
    <div class="relative">
      <p class="text-[10px] text-slate-600 leading-loose text-justify">
        Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; and especially whenever my hypos get such an upper hand of me, that it requires a strong moral principle to prevent me from deliberately stepping into the street, and methodically knocking people’s hats off—then, I account it high time to get to
      </p>
      <!-- Measurement -->
      <div class="absolute top-0 right-0 transform translate-x-full pl-2 flex items-center h-[17.5px] border-l border-red-300">
        <div class="h-px w-4 bg-red-300"></div>
        <span class="text-[10px] font-bold text-slate-900 ml-1">1.75</span>
      </div>
    </div>
  </div>

</div>
```

But as text gets larger, your eyes don’t need as much help. This means that for large headline text you might not need *any* extra line spacing, and a line-height of 1 is perfectly fine.

