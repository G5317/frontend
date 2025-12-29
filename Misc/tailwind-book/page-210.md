### Don’t scale down screenshots

Say you want to include a screenshot of your app on that same features page.

If you take a full-size screenshot and shrink it by 70% to make it fit, you’ll end up with an image that’s trying to cram way too much detail into far too little space.

```html
<!-- Scaled Down Screenshot Problem -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex items-center justify-between">
  
  <div class="w-1/2 pr-8">
    <h2 class="text-xl font-bold text-slate-900 mb-4">Take control of your day</h2>
    <p class="text-xs text-slate-500 mb-8 leading-relaxed">
      Get an overview of what your day looks like and conquer your to-dos one at a time.
    </p>
    
    <div class="space-y-4">
      <div class="flex items-start">
        <svg class="w-5 h-5 text-[#206bc4] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span class="text-xs text-slate-600">Add and prioritize new tasks as they come to you</span>
      </div>
      <div class="flex items-start">
        <svg class="w-5 h-5 text-[#206bc4] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span class="text-xs text-slate-600">Never forget an important a deadline</span>
      </div>
      <div class="flex items-start">
        <svg class="w-5 h-5 text-[#206bc4] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span class="text-xs text-slate-600">See your day/month/week at a quick glance</span>
      </div>
    </div>
  </div>

  <div class="w-1/2 relative">
    <!-- Blurry/Small Screenshot Simulated -->
    <div class="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden transform scale-50 origin-top-left w-[200%] h-[200%]">
      <!-- (Simulated detailed app interface) -->
      <div class="h-12 bg-[#4b6b90] flex items-center px-4">
        <div class="w-4 h-4 bg-white/20 rounded mr-2"></div>
        <div class="flex-1">
          <div class="h-2 w-32 bg-white/20 rounded"></div>
        </div>
      </div>
      <div class="flex h-full">
        <div class="w-48 bg-slate-50 border-r border-slate-200 p-4 space-y-2">
          <div class="h-2 w-24 bg-slate-200 rounded"></div>
          <div class="h-2 w-32 bg-slate-200 rounded"></div>
          <div class="h-2 w-20 bg-slate-200 rounded"></div>
        </div>
        <div class="flex-1 p-8 space-y-4">
          <div class="h-8 w-full bg-slate-100 rounded border border-slate-200"></div>
          <div class="h-8 w-full bg-slate-100 rounded border border-slate-200"></div>
          <div class="h-8 w-full bg-slate-100 rounded border border-slate-200"></div>
          <div class="h-8 w-full bg-slate-100 rounded border border-slate-200"></div>
        </div>
      </div>
    </div>
    
    <!-- Callout -->
    <div class="absolute -left-4 top-1/2 w-4 h-px bg-red-300"></div>
    <div class="absolute -left-4 top-1/2 h-24 w-px bg-red-300"></div>
    <div class="absolute top-[calc(50%+100px)] left-[-16px] text-[10px] text-slate-500 w-64">
      Details are distorted and hard to read
    </div>
  </div>

</div>
```

The 16px font in your app becomes a 4px font in your screenshot, and visitors will be squinting with their eyeballs two inches from the screen, struggling to make out what all that text says.

If you want to include a detailed screenshot in your design, take the screenshot at a smaller screen size (*like maybe your tablet layout*) and save a

