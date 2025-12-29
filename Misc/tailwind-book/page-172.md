# Emulate a light source

Have you ever noticed how some elements in an interface feel like they’re raised off of the page, while others feel like they are inset into the background?

```html
<!-- Raised vs Inset Example -->
<div class="max-w-3xl mx-auto flex">
  
  <!-- Inset Panel (Dark) -->
  <div class="w-1/2 bg-[#363b49] p-8 text-white relative">
    <div class="mb-6">
      <label class="block text-sm font-medium text-slate-400 mb-2">Transaction Type</label>
      <div class="relative">
        <select class="w-full bg-[#4a5162] border border-[#2b2f3b] rounded text-white py-2 px-3 shadow-inner appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500">
          <option>For Sale</option>
        </select>
        <svg class="w-4 h-4 text-white absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>
    </div>

    <div class="mb-6 relative">
      <label class="block text-sm font-medium text-slate-400 mb-2">Property Type</label>
      <div class="relative">
        <select class="w-full bg-[#4a5162] border border-[#2b2f3b] rounded text-white py-2 px-3 shadow-inner appearance-none focus:outline-none focus:ring-1 focus:ring-blue-500">
          <option>Residential</option>
        </select>
        <svg class="w-4 h-4 text-white absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>
      
      <!-- Callout Line -->
      <div class="absolute right-0 top-1/2 w-4 h-px bg-red-500 translate-x-full"></div>
      <div class="absolute right-0 top-1/2 w-px h-32 bg-red-500 translate-x-full translate-y-full"></div>
    </div>

    <div class="mb-6 border-t border-[#4a5162] pt-6 relative">
      <label class="block text-sm font-medium text-slate-400 mb-4">Price Range</label>
      <div class="relative h-1 bg-[#2b2f3b] rounded-full mb-4">
        <div class="absolute left-1/4 right-1/4 h-full bg-blue-400 rounded-full"></div>
        <div class="absolute left-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#6b7280] rounded-full border border-[#2b2f3b] shadow"></div>
        <div class="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-[#6b7280] rounded-full border border-[#2b2f3b] shadow"></div>
      </div>
      <div class="flex justify-between text-xs font-bold">
        <span>$500,000</span>
        <span>$1,500,000</span>
      </div>

      <!-- Callout Line -->
      <div class="absolute left-0 top-1/2 w-4 h-px bg-red-500 -translate-x-full"></div>
      <div class="absolute left-0 top-1/2 w-px h-24 bg-red-500 -translate-x-full translate-y-full"></div>
    </div>

    <div class="mb-6 border-t border-[#4a5162] pt-6">
      <label class="block text-sm font-medium text-slate-400 mb-4">Features</label>
      <div class="space-y-3">
        <label class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-[#2b2f3b] rounded border border-[#4a5162] shadow-inner"></div>
          <span class="text-sm font-bold">Balcony</span>
        </label>
        <label class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-[#2b2f3b] rounded border border-[#4a5162] shadow-inner"></div>
          <span class="text-sm font-bold">Central Air</span>
        </label>
        <label class="flex items-center space-x-3">
          <div class="w-5 h-5 bg-[#2b2f3b] rounded border border-[#4a5162] shadow-inner"></div>
          <span class="text-sm font-bold">Pool</span>
        </label>
      </div>
    </div>
    
    <div class="absolute bottom-[-30px] left-0 text-xs text-slate-600">Appears inset</div>
  </div>

  <!-- Raised Cards (Light) -->
  <div class="w-1/2 bg-[#e5e7eb] p-8 space-y-6 relative">
    
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <img src="https://images.unsplash.com/photo-1600596542815-2a4d9fdb52b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="House" class="w-full h-40 object-cover">
      <div class="p-6">
        <div class="text-[10px] font-bold text-slate-500 uppercase tracking-wide mb-1">Detached House • 5y old</div>
        <div class="text-2xl font-normal text-slate-900 mb-1">$680,000</div>
        <div class="text-sm text-slate-500">528 Douglas Street</div>
      </div>
    </div>

    <div class="bg-white rounded-lg shadow-md overflow-hidden relative">
      <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Modern House" class="w-full h-40 object-cover">
      <!-- (Content truncated) -->
    </div>

    <div class="absolute bottom-[-30px] left-0 text-xs text-slate-600">Appears raised</div>
  </div>

</div>
```

Creating this effect might look complicated at first, but it actually only requires you to understand one fundamental rule.

