```html
<!-- Headline Line Height Comparison -->
<div class="space-y-12 max-w-2xl mx-auto">
  
  <!-- Bad: Tall Line Height on Headline -->
  <div class="bg-white border border-slate-200 shadow-sm p-12">
    <div class="relative mb-6">
      <h1 class="text-4xl font-serif font-bold text-slate-900 leading-normal">Team communication<br>optimized for deep work.</h1>
      <!-- Measurement -->
      <div class="absolute top-[28px] right-0 transform translate-x-full pl-2 flex items-center h-[54px] border-l border-red-300">
        <div class="h-px w-4 bg-red-300"></div>
        <span class="text-[10px] font-bold text-slate-900 ml-1">1.5</span>
      </div>
    </div>
    <p class="text-slate-600 leading-relaxed">Meet Sarah, the founder of CoffeeKit and waffle lover. CoffeeKit helps boutique coffee shops manage their business operations.</p>
  </div>

  <!-- Good: Tight Line Height on Headline -->
  <div class="bg-white border border-slate-200 shadow-sm p-12">
    <div class="relative mb-6">
      <h1 class="text-4xl font-serif font-bold text-slate-900 leading-none">Team communication<br>optimized for deep work.</h1>
      <!-- Measurement -->
      <div class="absolute top-[18px] right-0 transform translate-x-full pl-2 flex items-center h-[36px] border-l border-red-300">
        <div class="h-px w-4 bg-red-300"></div>
        <span class="text-[10px] font-bold text-slate-900 ml-1">1</span>
      </div>
    </div>
    <p class="text-slate-600 leading-relaxed">Meet Sarah, the founder of CoffeeKit and waffle lover. CoffeeKit helps boutique coffee shops manage their business operations.</p>
  </div>

</div>
```

Line-height and font size are *inversely* proportional — use a taller line-height for small text and a shorter line-height for large text.

