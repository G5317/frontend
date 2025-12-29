If you really need to fit a whole-app screenshot in a tight space, try drawing a simplified version of the UI with details removed and small text replaced with simple lines:

```html
<!-- Simplified UI Illustration -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex items-center justify-between">
  
  <div class="w-1/2 pr-8">
    <h2 class="text-xl font-bold text-slate-900 mb-4">Take control of your day</h2>
    <p class="text-xs text-slate-500 mb-8 leading-relaxed">
      Get an overview of what your day looks like and conquer your to-dos one at a time.
    </p>
    
    <!-- (Same Feature List) -->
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
    <!-- Simplified UI Illustration -->
    <div class="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden transform scale-50 origin-top-left w-[200%] h-[200%]">
      <div class="h-12 bg-[#4b6b90] flex items-center px-4">
        <div class="w-4 h-4 bg-white/20 rounded mr-2"></div>
        <div class="flex-1">
          <div class="h-2 w-32 bg-white/20 rounded"></div>
        </div>
        <div class="flex space-x-2">
          <div class="w-2 h-2 bg-white/20 rounded-full"></div>
          <div class="w-2 h-2 bg-white/20 rounded-full"></div>
          <div class="w-2 h-2 bg-white/20 rounded-full"></div>
        </div>
      </div>
      <div class="flex h-full">
        <div class="w-48 bg-slate-50 border-r border-slate-200 p-6 space-y-4">
          <div class="h-2 w-24 bg-slate-200 rounded"></div>
          <div class="h-2 w-32 bg-slate-200 rounded"></div>
          <div class="h-2 w-20 bg-slate-200 rounded"></div>
          <div class="h-px bg-slate-200 w-full my-4"></div>
          <div class="space-y-3">
            <div class="flex items-center"><div class="w-2 h-2 rounded-full bg-blue-300 mr-2"></div><div class="h-1.5 w-16 bg-slate-200 rounded"></div></div>
            <div class="flex items-center"><div class="w-2 h-2 rounded-full bg-green-300 mr-2"></div><div class="h-1.5 w-20 bg-slate-200 rounded"></div></div>
            <div class="flex items-center"><div class="w-2 h-2 rounded-full bg-yellow-300 mr-2"></div><div class="h-1.5 w-12 bg-slate-200 rounded"></div></div>
            <div class="flex items-center"><div class="w-2 h-2 rounded-full bg-red-300 mr-2"></div><div class="h-1.5 w-24 bg-slate-200 rounded"></div></div>
          </div>
        </div>
        <div class="flex-1 p-8 space-y-6">
          <!-- Simplified Task List -->
          <div class="flex items-center border-b border-slate-100 pb-2">
            <div class="w-4 h-4 rounded-full bg-cyan-400 mr-4"></div>
            <div class="h-2 w-64 bg-slate-300 rounded"></div>
            <div class="w-2 h-2 rounded-full bg-yellow-400 ml-auto"></div>
          </div>
          <div class="flex items-center border-b border-slate-100 pb-2">
            <div class="w-4 h-4 rounded-full bg-cyan-400 mr-4"></div>
            <div class="h-2 w-48 bg-slate-300 rounded"></div>
            <div class="w-2 h-2 rounded-full bg-yellow-400 ml-auto"></div>
          </div>
          
          <div class="bg-slate-50 border border-slate-200 rounded p-4 flex items-center justify-between">
            <div class="space-y-2">
              <div class="h-2 w-32 bg-[#4b6b90] rounded"></div>
              <div class="h-1 w-12 bg-slate-300 rounded"></div>
            </div>
            <div class="flex space-x-2">
              <div class="w-4 h-4 bg-slate-200 rounded"></div>
              <div class="w-4 h-4 bg-slate-200 rounded"></div>
            </div>
          </div>

          <div class="flex items-center border-b border-slate-100 pb-2 opacity-50">
            <div class="w-4 h-4 rounded-full border-2 border-slate-200 mr-4"></div>
            <div class="h-2 w-56 bg-slate-200 rounded"></div>
          </div>
          <div class="flex items-center border-b border-slate-100 pb-2 opacity-50">
            <div class="w-4 h-4 rounded-full border-2 border-slate-200 mr-4"></div>
            <div class="h-2 w-40 bg-slate-200 rounded"></div>
          </div>
          <div class="flex items-center border-b border-slate-100 pb-2 opacity-50">
            <div class="w-4 h-4 rounded-full border-2 border-slate-200 mr-4"></div>
            <div class="h-2 w-64 bg-slate-200 rounded"></div>
            <div class="w-2 h-2 rounded-full bg-purple-400 ml-auto"></div>
          </div>
          <div class="flex items-center opacity-50">
            <div class="text-slate-400 font-bold mr-4 text-lg">+</div>
            <div class="h-2 w-24 bg-slate-300 rounded"></div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Callout -->
    <div class="absolute -left-4 top-1/4 w-4 h-px bg-red-300"></div>
    <div class="absolute -left-4 top-1/4 h-32 w-px bg-red-300"></div>
    <div class="absolute top-[calc(25%+136px)] left-[-16px] text-[10px] text-slate-500 w-64">
      Illustration of simplified UI
    </div>
  </div>

</div>
```

It’ll still communicate the big-picture design without tempting visitors to try and make out all of the details.

### Don’t scale down icons, either

Just as icons drawn to be used at 16px look chunky when you scale them up, icons intended to be used at larger sizes look choppy and fuzzy when you scale them down.

The most extreme example of this are favicons, those little icons you see next to the page title in a browser tab.

If you try to shrink a logo drawn at 128px down to favicon size, it all turns to

