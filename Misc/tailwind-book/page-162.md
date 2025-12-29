# Accessible doesn’t have to mean ugly

To make sure your designs are accessible, the Web Content Accessibility Guidelines (WCAG) recommend that normal text (*under ~18px*) has a contrast ratio of at least 4.5:1, and that larger text has a contrast ratio of at least 3:1.

```html
<!-- Accessibility Contrast Table -->
<div class="max-w-3xl mx-auto bg-white border border-slate-200 shadow-sm p-8 pb-12">
  
  <h3 class="text-sm font-bold text-slate-900 mb-6">Normal Text</h3>
  <div class="w-full text-xs mb-12">
    <div class="flex border-b border-slate-100 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
      <div class="w-1/2">Example</div>
      <div class="w-1/6">Color</div>
      <div class="w-1/6 text-right">Contrast</div>
      <div class="w-1/6 text-right">Grade</div>
    </div>
    
    <!-- Fail Row -->
    <div class="flex py-4 border-b border-slate-100 items-center">
      <div class="w-1/2 text-base" style="color: hsl(0, 0%, 54%);">The five boxing wizards jump quickly.</div>
      <div class="w-1/6 font-mono text-slate-500">hsl(0, 0%, 54%)</div>
      <div class="w-1/6 text-right font-bold text-slate-900">3.45:1</div>
      <div class="w-1/6 flex justify-end">
        <span class="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Fail</span>
      </div>
    </div>

    <!-- AA Row -->
    <div class="flex py-4 border-b border-slate-100 items-center">
      <div class="w-1/2 text-base" style="color: hsl(0, 0%, 42%);">The five boxing wizards jump quickly.</div>
      <div class="w-1/6 font-mono text-slate-500">hsl(0, 0%, 42%)</div>
      <div class="w-1/6 text-right font-bold text-slate-900">5.41:1</div>
      <div class="w-1/6 flex justify-end">
        <span class="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">AA</span>
      </div>
    </div>

    <!-- AAA Row -->
    <div class="flex py-4 border-b border-slate-100 items-center">
      <div class="w-1/2 text-base" style="color: hsl(0, 0%, 33%);">The five boxing wizards jump quickly.</div>
      <div class="w-1/6 font-mono text-slate-500">hsl(0, 0%, 33%)</div>
      <div class="w-1/6 text-right font-bold text-slate-900">7.57:1</div>
      <div class="w-1/6 flex justify-end">
        <span class="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">AAA</span>
      </div>
    </div>
  </div>

  <h3 class="text-sm font-bold text-slate-900 mb-6">Large Text</h3>
  <div class="w-full text-xs">
    <div class="flex border-b border-slate-100 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
      <div class="w-1/2">Example</div>
      <div class="w-1/6">Color</div>
      <div class="w-1/6 text-right">Contrast</div>
      <div class="w-1/6 text-right">Grade</div>
    </div>
    
    <!-- Fail Row -->
    <div class="flex py-4 border-b border-slate-100 items-center">
      <div class="w-1/2 text-xl" style="color: hsl(0, 0%, 59%);">The five boxing wizards jump...</div>
      <div class="w-1/6 font-mono text-slate-500">hsl(0, 0%, 59%)</div>
      <div class="w-1/6 text-right font-bold text-slate-900">2.96:1</div>
      <div class="w-1/6 flex justify-end">
        <span class="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">Fail</span>
      </div>
    </div>

    <!-- AA Row -->
    <div class="flex py-4 border-b border-slate-100 items-center">
      <div class="w-1/2 text-xl" style="color: hsl(0, 0%, 54%);">The five boxing wizards jump...</div>
      <div class="w-1/6 font-mono text-slate-500">hsl(0, 0%, 54%)</div>
      <div class="w-1/6 text-right font-bold text-slate-900">3.45:1</div>
      <div class="w-1/6 flex justify-end">
        <span class="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">AA</span>
      </div>
    </div>

    <!-- AAA Row -->
    <div class="flex py-4 border-b border-slate-100 items-center">
      <div class="w-1/2 text-xl" style="color: hsl(0, 0%, 42%);">The five boxing wizards jump...</div>
      <div class="w-1/6 font-mono text-slate-500">hsl(0, 0%, 42%)</div>
      <div class="w-1/6 text-right font-bold text-slate-900">5.41:1</div>
      <div class="w-1/6 flex justify-end">
        <span class="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">AAA</span>
      </div>
    </div>
  </div>

</div>
```

For typical *dark-text-on-a-light-background* situations, meeting this recommendation is pretty easy, but it gets a lot trickier when you start working with color.

