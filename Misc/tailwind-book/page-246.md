If a set of radio buttons are an important part of the UI you’re designing, try something like selectable cards instead:

```html
<!-- Selectable Cards (Radio Buttons) -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="w-full">
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-lg font-medium text-[#1e3a8a]">Change Plan</h3>
      <a href="#" class="text-xs font-medium text-[#3b82f6] hover:text-[#1e40af]">Cancel your plan</a>
    </div>
    
    <div class="grid grid-cols-4 gap-4">
      <!-- Card 1 -->
      <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200 cursor-pointer hover:border-slate-300">
        <h4 class="text-[10px] font-bold text-[#1e3a8a] uppercase tracking-wide mb-2">Hobby</h4>
        <div class="text-2xl font-bold text-[#1e3a8a] mb-1">1 <span class="text-sm">GB</span></div>
        <div class="text-xs font-medium text-slate-500">$5 / mo</div>
      </div>

      <!-- Card 2 (Selected) -->
      <div class="bg-[#f0fdf9] rounded-lg p-4 shadow-sm border-2 border-[#10b981] relative cursor-pointer">
        <div class="absolute top-2 right-2 text-[#10b981]">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
        </div>
        <h4 class="text-[10px] font-bold text-[#065f46] uppercase tracking-wide mb-2">Growth</h4>
        <div class="text-2xl font-bold text-[#065f46] mb-1">5 <span class="text-sm">GB</span></div>
        <div class="text-xs font-medium text-[#047857]">$10 / mo</div>
      </div>

      <!-- Card 3 -->
      <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200 cursor-pointer hover:border-slate-300">
        <h4 class="text-[10px] font-bold text-[#1e3a8a] uppercase tracking-wide mb-2">Business</h4>
        <div class="text-2xl font-bold text-[#1e3a8a] mb-1">10 <span class="text-sm">GB</span></div>
        <div class="text-xs font-medium text-slate-500">$15 / mo</div>
      </div>

      <!-- Card 4 -->
      <div class="bg-white rounded-lg p-4 shadow-sm border border-slate-200 cursor-pointer hover:border-slate-300">
        <h4 class="text-[10px] font-bold text-[#1e3a8a] uppercase tracking-wide mb-2">Enterprise</h4>
        <div class="text-2xl font-bold text-[#1e3a8a] mb-1">20 <span class="text-sm">GB</span></div>
        <div class="text-xs font-medium text-slate-500">$20 / mo</div>
      </div>
    </div>
  </div>
</div>
```

Don’t let your existing beliefs hold back your designs — constraints are powerful but sometimes a bit of freedom is just what you need to take an interface to the next level.
