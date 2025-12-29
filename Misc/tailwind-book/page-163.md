### Flipping the contrast

When using white text on a colored background, you’d be surprised how dark the color often needs to be to meet that 4.5:1 contrast ratio.

```html
<!-- Bad Contrast Examples -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden p-8">
  
  <div class="divide-y divide-slate-100">
    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Molly Sanders" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Molly Sanders</div>
          <div class="text-xs text-slate-500">VP of Sales</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#2dd4bf] text-white text-xs font-bold px-3 py-1 rounded-full">Approved</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">2.25 (Fail)</span>
      </div>
    </div>

    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Michael Roberts" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Michael Roberts</div>
          <div class="text-xs text-slate-500">Advisory Board</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#fbbf24] text-white text-xs font-bold px-3 py-1 rounded-full">Awaiting Approval</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">1.56 (Fail)</span>
      </div>
    </div>

    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Devin Childs" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Devin Childs</div>
          <div class="text-xs text-slate-500">Marketing Manager</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#f87171] text-white text-xs font-bold px-3 py-1 rounded-full">Declined</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">3.14 (Fail)</span>
      </div>
    </div>
  </div>
</div>
```

This can create hierarchy issues when those elements aren’t supposed to be the focus of the page — dark colored backgrounds will really grab the user’s attention.

```html
<!-- Dark Backgrounds (Hierarchy Issue) -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden p-8 mt-12">
  
  <div class="divide-y divide-slate-100">
    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Molly Sanders" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Molly Sanders</div>
          <div class="text-xs text-slate-500">VP of Sales</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#0f766e] text-white text-xs font-bold px-3 py-1 rounded-full">Approved</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">5.97 (AA)</span>
      </div>
    </div>

    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Michael Roberts" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Michael Roberts</div>
          <div class="text-xs text-slate-500">Advisory Board</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#854d0e] text-white text-xs font-bold px-3 py-1 rounded-full">Awaiting Approval</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">5.07 (AA)</span>
      </div>
    </div>

    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Devin Childs" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Devin Childs</div>
          <div class="text-xs text-slate-500">Marketing Manager</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#b91c1c] text-white text-xs font-bold px-3 py-1 rounded-full">Declined</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">5.34 (AA)</span>
      </div>
    </div>
  </div>
</div>
```

