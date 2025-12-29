```html
<!-- Consistent Type Scale Example -->
<div class="max-w-2xl mx-auto bg-slate-50 p-12">
  <div class="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden flex">
    <img src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Leather Sofa" class="w-1/3 object-cover">
    <div class="w-2/3 p-6 relative">
      <!-- Overlay Labels (Simulated) -->
      <div class="absolute right-0 top-6 w-full pointer-events-none opacity-50">
        <div class="flex items-center justify-end mb-1"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">18px</span></div>
        <div class="flex items-center justify-end mb-4"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">14px</span></div>
        <div class="flex items-center justify-end mb-3"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">14px</span></div>
        <div class="flex items-center justify-end mb-2"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">24px</span></div>
        <div class="flex items-center justify-end mb-6"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">16px</span></div>
        <div class="flex items-center justify-end mb-4"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">14px</span></div>
        <div class="flex items-center justify-end mb-6"><div class="h-px bg-green-400 w-8 mr-2"></div><span class="text-[10px] font-bold text-slate-900 w-8">14px</span></div>
      </div>

      <h2 class="font-bold text-slate-900 mb-1" style="font-size: 18px;">Brooklyn Leather Sofa (82”)</h2>
      <a href="#" class="text-slate-500 hover:underline mb-4 block" style="font-size: 14px;">View Full Product Details →</a>
      
      <div class="flex items-center mb-3">
        <span class="text-slate-500 mr-2" style="font-size: 14px;">Select Color:</span>
        <div class="flex space-x-2">
          <div class="w-4 h-4 rounded-full bg-[#8D6E63] ring-2 ring-[#8D6E63] ring-offset-1"></div>
          <div class="w-4 h-4 rounded-full bg-slate-800 border border-slate-200"></div>
          <div class="w-4 h-4 rounded-full bg-slate-200 border border-slate-200"></div>
        </div>
      </div>

      <div class="font-bold text-slate-900 mb-2" style="font-size: 24px;">$1,500</div>
      <p class="text-slate-500 mb-6 leading-relaxed" style="font-size: 16px;">10-year limited warranty. Read about the terms in the limited warranty brochure.</p>
      
      <button class="bg-slate-800 text-white font-bold py-2 px-4 rounded shadow-sm flex items-center mb-4" style="font-size: 14px;">
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"></path></svg>
        ADD TO CART
      </button>

      <div class="flex items-center text-green-600 mb-6" style="font-size: 14px;">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        Available to ship
      </div>

      <div class="bg-slate-100 p-4 -mx-6 -mb-6">
        <h3 class="font-bold text-slate-900 mb-2" style="font-size: 16px;">Delivery Calculator</h3>
        <input type="text" placeholder="Enter your postcode for estimated delivery cost" class="w-full border border-slate-300 rounded p-2 bg-white" style="font-size: 14px;">
      </div>
    </div>
  </div>
</div>
```

### Avoid em units

When you’re building a type scale, don’t use *em* units to define your sizes.

Because *em* units are relative to the current font size, the computed font size of nested elements is often not actually a value in your scale.

For example, say you’ve defined an em-based type scale like this:

```html
<!-- Em Scale Visualization -->
<div class="max-w-2xl mx-auto p-12">
  <div class="flex items-baseline border-b border-slate-100 pb-2 mb-8">
    <div class="w-24 text-xs font-bold text-slate-900 font-mono">.75em</div>
    <p class="text-slate-700" style="font-size: .75em;">The quick brown fox jumps over the lazy dog</p>
  </div>
  <div class="flex items-baseline border-b border-slate-100 pb-2 mb-8">
    <div class="w-24 text-xs font-bold text-slate-900 font-mono">.875em</div>
    <p class="text-slate-700" style="font-size: .875em;">The quick brown fox jumps over the lazy dog</p>
  </div>
  <div class="flex items-baseline border-b border-slate-100 pb-2 mb-8">
    <div class="w-24 text-xs font-bold text-slate-900 font-mono">1em</div>
    <p class="text-slate-700" style="font-size: 1em;">The quick brown fox jumps over the lazy dog</p>
  </div>
  <div class="flex items-baseline border-b border-slate-100 pb-2 mb-8">
    <div class="w-24 text-xs font-bold text-slate-900 font-mono">1.25em</div>
    <p class="text-slate-700" style="font-size: 1.25em;">The quick brown fox jumps over the lazy dog</p>
  </div>
  <div class="flex items-baseline border-b border-slate-100 pb-2 mb-8">
    <div class="w-24 text-xs font-bold text-slate-900 font-mono">1.5em</div>
    <p class="text-slate-700" style="font-size: 1.5em;">The quick brown fox jumps over the lazy dog</p>
  </div>
</div>
```

