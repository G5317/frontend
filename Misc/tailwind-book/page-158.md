# Greys don’t have to be grey

By definition, true grey has a saturation of 0% — it doesn’t have any actual *color* in it at all.

```html
<!-- True Grey Scale -->
<div class="flex flex-col items-center p-12 bg-white">
  <div class="w-full max-w-md bg-gradient-to-r from-black to-white h-4 rounded-full mb-8 relative border border-slate-200">
    <div class="absolute bottom-0 left-0 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-1/4 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-1/2 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 left-3/4 w-px h-6 bg-slate-300 translate-y-full"></div>
    <div class="absolute bottom-0 right-0 w-px h-6 bg-slate-300 translate-y-full"></div>
  </div>

  <div class="flex justify-between w-full max-w-md text-center">
    <div>
      <div class="w-8 h-8 bg-black rounded mx-auto mb-2 border border-slate-200"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 0%</div>
      <div class="text-[10px] font-bold text-slate-900">L 0%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#404040] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 0%</div>
      <div class="text-[10px] font-bold text-slate-900">L 25%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#808080] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 0%</div>
      <div class="text-[10px] font-bold text-slate-900">L 50%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-[#bfbfbf] rounded mx-auto mb-2"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 0%</div>
      <div class="text-[10px] font-bold text-slate-900">L 75%</div>
    </div>
    <div>
      <div class="w-8 h-8 bg-white rounded mx-auto mb-2 border border-slate-200"></div>
      <div class="text-[10px] text-slate-500">H 210</div>
      <div class="text-[10px] text-slate-500">S 0%</div>
      <div class="text-[10px] font-bold text-slate-900">L 100%</div>
    </div>
  </div>
</div>
```

But in practice, a lot of the colors that we *think of* as grey are actually saturated quite heavily:

```html
<!-- Saturated Grey UI -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-8 pb-12 flex flex-col items-center">
  <div class="bg-[#eff2f6] rounded-lg shadow-sm w-full max-w-lg overflow-hidden relative">
    <div class="p-6 pb-4 border-b border-[#dfe3e9]">
      <h3 class="text-[#121c2d] text-base font-medium mb-4">Recently Updated</h3>
      <div class="flex space-x-4">
        <!-- Card 1 -->
        <div class="bg-white rounded-lg shadow-sm border border-[#e3e8ee] p-4 flex-1">
          <div class="flex justify-between items-start mb-2">
            <h4 class="text-[#121c2d] text-xs font-bold">Carl Phillips</h4>
            <span class="bg-[#fef3c7] text-[#92400e] text-[10px] font-bold px-2 py-0.5 rounded-full">Pending</span>
          </div>
          <div class="text-xl font-medium text-[#1e3a8a] mb-1">US$249.00</div>
          <div class="text-[10px] text-[#64748b]">Due in 5 days</div>
          <button class="w-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] font-bold text-[10px] py-2 rounded mt-4">View Invoice ></button>
        </div>
        
        <!-- Card 2 -->
        <div class="bg-white rounded-lg shadow-sm border border-[#e3e8ee] p-4 flex-1">
          <h4 class="text-[#121c2d] text-xs font-bold mb-2">Tyler Burns</h4>
          <div class="text-xl font-medium text-[#1e3a8a] mb-1">US$479.00</div>
          <div class="text-[10px] text-[#64748b]">Due yesterday</div>
          <button class="w-full bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] font-bold text-[10px] py-2 rounded mt-4">View Invoice ></button>
        </div>
      </div>
    </div>
    
    <div class="p-6">
      <h3 class="text-[#121c2d] text-base font-medium mb-4">All Invoices</h3>
      <div class="bg-white rounded-lg shadow-sm border border-[#e3e8ee]">
        <div class="bg-[#f8fafc] border-b border-[#e3e8ee] px-4 py-3 flex justify-between text-[10px] font-bold text-[#64748b] uppercase tracking-wide">
          <span>Client</span>
          <span>Issued Date</span>
        </div>
        <div class="p-4 flex items-center">
          <div class="w-6 h-6 rounded-full bg-[#1e293b] mr-3"></div>
          <span class="text-xs font-medium text-[#121c2d]">Maria Schmidt</span>
        </div>
      </div>
    </div>

    <!-- Callouts -->
    <div class="absolute top-[80px] right-[-140px] flex items-center">
      <div class="w-8 h-8 bg-[#121c2d] rounded shadow-sm mr-2 border border-white"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(212, <span class="font-bold text-slate-900">56%</span>, 16%)</span>
      <div class="w-16 h-px bg-red-300 ml-2"></div>
    </div>
    <div class="absolute top-[130px] right-[-140px] flex items-center">
      <div class="w-8 h-8 bg-[#64748b] rounded shadow-sm mr-2 border border-white"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(212, <span class="font-bold text-slate-900">18%</span>, 35%)</span>
      <div class="w-24 h-px bg-red-300 ml-2"></div>
    </div>
    <div class="absolute top-[180px] right-[-140px] flex items-center">
      <div class="w-8 h-8 bg-[#f1f5f9] rounded shadow-sm mr-2 border border-[#cbd5e1]"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(210, <span class="font-bold text-slate-900">32%</span>, 93%)</span>
      <div class="w-12 h-px bg-red-300 ml-2"></div>
    </div>
    <div class="absolute top-[230px] right-[-140px] flex items-center">
      <div class="w-8 h-8 bg-[#f8fafc] rounded shadow-sm mr-2 border border-[#cbd5e1]"></div>
      <span class="text-[10px] font-mono text-slate-500">hsl(210, <span class="font-bold text-slate-900">38%</span>, 97%)</span>
      <div class="w-8 h-px bg-red-300 ml-2"></div>
    </div>
  </div>
</div>
```

This saturation is what makes some greys feel cool and other greys feel warm.

