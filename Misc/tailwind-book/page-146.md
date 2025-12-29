You might also need colors to emphasize different semantic *states*, like red for confirming a destructive action:

```html
<!-- Semantic Color: Red (Destructive) -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 pb-12 flex flex-col items-center">
  
  <div class="bg-white rounded-lg shadow-sm w-full max-w-md overflow-hidden relative">
    <div class="h-1 bg-[#dc2626]"></div>
    <div class="p-6">
      <div class="flex items-start space-x-4">
        <div class="w-8 h-8 rounded-full bg-[#fecaca] flex items-center justify-center text-[#dc2626] shrink-0">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
        </div>
        <div>
          <h3 class="text-sm font-bold text-slate-900 mb-2">Deactivate account</h3>
          <p class="text-xs text-slate-500 leading-relaxed mb-0">Are you sure you want to deactivate your account? By doing this you will lose all of your saved data and will not be able to retrieve it.</p>
        </div>
      </div>
    </div>
    <div class="bg-slate-50 px-6 py-4 flex justify-end space-x-3 border-t border-slate-100">
      <button class="text-slate-600 font-bold text-xs px-4 py-2 hover:bg-slate-200 rounded">Cancel</button>
      <button class="bg-[#fee2e2] text-[#b91c1c] font-bold text-xs py-2 px-4 rounded shadow-sm hover:bg-[#fecaca]">Deactivate</button>
    </div>
  </div>

  <div class="flex space-x-2 mt-8">
    <div class="w-8 h-8 rounded bg-[#450a0a]"></div>
    <div class="w-8 h-8 rounded bg-[#7f1d1d]"></div>
    <div class="w-8 h-8 rounded bg-[#b91c1c]"></div>
    <div class="w-8 h-8 rounded bg-[#ef4444]"></div>
    <div class="w-8 h-8 rounded bg-[#f87171]"></div>
    <div class="w-8 h-8 rounded bg-[#fca5a5]"></div>
    <div class="w-8 h-8 rounded bg-[#fef2f2] border border-slate-100"></div>
  </div>
</div>
```

...yellow for a warning message:

```html
<!-- Semantic Color: Yellow (Warning) -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 pb-12 flex flex-col items-center mt-12">
  
  <div class="bg-[#fffbeb] border border-[#fcd34d] rounded-lg p-4 flex items-center w-full max-w-md shadow-sm">
    <div class="w-8 h-8 rounded-full bg-[#fde68a] flex items-center justify-center text-[#b45309] shrink-0 mr-4">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
    </div>
    <div>
      <h3 class="text-xs font-bold text-[#92400e]">Warning!</h3>
      <p class="text-xs text-[#b45309]">You must be an administrator to access this page.</p>
    </div>
  </div>

  <div class="flex space-x-2 mt-8">
    <div class="w-8 h-8 rounded bg-[#422006]"></div>
    <div class="w-8 h-8 rounded bg-[#713f12]"></div>
    <div class="w-8 h-8 rounded bg-[#ca8a04]"></div>
    <div class="w-8 h-8 rounded bg-[#eab308]"></div>
    <div class="w-8 h-8 rounded bg-[#fde047]"></div>
    <div class="w-8 h-8 rounded bg-[#fef08a]"></div>
    <div class="w-8 h-8 rounded bg-[#fefce8] border border-slate-100"></div>
  </div>
</div>
```

...or green to highlight a positive trend:

```html
<!-- Semantic Color: Green (Positive) -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 pb-12 flex flex-col items-center mt-12">
  
  <div class="bg-white rounded-lg shadow-sm border border-slate-200 p-4 w-full max-w-sm flex items-center justify-between">
    <div>
      <h3 class="text-xs font-bold text-slate-900 uppercase">DOW J</h3>
      <p class="text-[10px] text-slate-500">Dow Jones Industrial Average</p>
    </div>
    <div class="flex items-center space-x-4">
      <!-- Mini Chart -->
      <svg class="w-12 h-6 text-[#22c55e]" fill="none" stroke="currentColor" viewBox="0 0 24 12"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 8l6-3 4 4 6-6 6 2"></path></svg>
      <div class="text-right">
        <div class="text-xs font-bold text-slate-900">25,461.70</div>
        <span class="bg-[#dcfce7] text-[#15803d] text-[10px] font-bold px-1.5 py-0.5 rounded">+ 190.87</span>
      </div>
    </div>
  </div>

  <div class="flex space-x-2 mt-8">
    <div class="w-8 h-8 rounded bg-[#14532d]"></div>
    <div class="w-8 h-8 rounded bg-[#166534]"></div>
    <div class="w-8 h-8 rounded bg-[#22c55e]"></div>
    <div class="w-8 h-8 rounded bg-[#4ade80]"></div>
    <div class="w-8 h-8 rounded bg-[#86efac]"></div>
    <div class="w-8 h-8 rounded bg-[#bbf7d0]"></div>
    <div class="w-8 h-8 rounded bg-[#f0fdf4] border border-slate-100"></div>
  </div>
</div>
```

