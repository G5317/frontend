# Decorate your backgrounds

Even if you do a great job with hierarchy, spacing, and typography, sometimes a design will still feel a little bit plain.

A great way to break up some of the monotony without drastically altering the design is to add some excitement to a few of your backgrounds.

### Change the background color

One way to add some excitement to a background is to simply change the color.

```html
<!-- Background Color Example -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Plain Card -->
  <div class="w-1/2 bg-slate-100 p-8 rounded-lg">
    <div class="bg-white rounded-lg shadow-sm overflow-hidden w-64 mx-auto">
      <div class="p-6">
        <h3 class="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">Premium</h3>
        <div class="flex items-baseline mb-4">
          <span class="text-3xl font-light text-slate-900">$</span>
          <span class="text-5xl font-light text-slate-900">9</span>
          <span class="text-slate-500 ml-1">/ mo</span>
        </div>
        <div class="text-2xl font-light text-slate-400 mb-4">+</div>
        <div class="text-3xl font-light text-slate-900 mb-1">2.5%</div>
        <p class="text-xs text-slate-500 mb-6">per successful card charge</p>
        
        <div class="flex items-center mb-1">
          <span class="text-lg font-normal text-slate-900 mr-2">$5,000</span>
          <span class="text-[10px] border border-slate-200 rounded px-1 text-slate-500">USD ▾</span>
        </div>
        <p class="text-[10px] text-slate-500">Maximum Monthly Revenue</p>
      </div>
      <div class="bg-slate-50 p-4 text-center border-t border-slate-100">
        <button class="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center justify-center w-full">
          Start Free Trial <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Colored Background Card -->
  <div class="w-1/2 bg-slate-100 p-8 rounded-lg">
    <div class="bg-[#5c7cfa] rounded-lg shadow-lg overflow-hidden w-64 mx-auto">
      <div class="p-6 text-white">
        <h3 class="text-xs font-bold uppercase tracking-widest mb-4 text-blue-100">Premium</h3>
        <div class="flex items-baseline mb-4">
          <span class="text-3xl font-light text-blue-200">$</span>
          <span class="text-5xl font-light">9</span>
          <span class="text-blue-200 ml-1">/ mo</span>
        </div>
        <div class="text-2xl font-light text-blue-300 mb-4">+</div>
        <div class="text-3xl font-light mb-1">2.5%</div>
        <p class="text-xs text-blue-200 mb-6">per successful card charge</p>
        
        <div class="flex items-center mb-1">
          <span class="text-lg font-normal mr-2">$5,000</span>
          <span class="text-[10px] border border-blue-400 rounded px-1 text-blue-200">USD ▾</span>
        </div>
        <p class="text-[10px] text-blue-200">Maximum Monthly Revenue</p>
      </div>
      <div class="bg-white p-4 text-center">
        <button class="text-xs font-bold text-[#5c7cfa] uppercase tracking-wider flex items-center justify-center w-full">
          Start Free Trial <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
      </div>
    </div>
  </div>

</div>
```

