lot of space for it so you don’t have to shrink it as much:

```html
<!-- Tablet Layout Screenshot -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex items-center justify-between">
  
  <div class="w-1/2 pr-8">
    <h2 class="text-xl font-bold text-slate-900 mb-4">Take control of your day</h2>
    <p class="text-xs text-slate-500 mb-8 leading-relaxed">
      Get an overview of what your day looks like and conquer your to-dos one at a time.
    </p>
    
    <!-- (Same Feature List as before) -->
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
    <!-- Tablet-sized Screenshot Simulated -->
    <div class="bg-white rounded-lg shadow-md border border-slate-200 overflow-hidden transform scale-90 origin-top-left w-[110%] h-[110%]">
      <div class="h-12 bg-[#4b6b90] flex items-center px-4 justify-between">
        <div class="w-4 h-4 bg-white/20 rounded mr-2"></div>
        <div class="flex space-x-2">
          <div class="w-4 h-4 bg-white/20 rounded"></div>
          <div class="w-4 h-4 bg-white/20 rounded"></div>
        </div>
      </div>
      <div class="p-6">
        <div class="text-[10px] font-bold text-slate-900 mb-2">Today <span class="text-slate-400 font-normal">Dec 11, 2018</span></div>
        <div class="space-y-2">
          <div class="flex items-center p-2 border-b border-slate-100">
            <div class="w-4 h-4 rounded-full bg-[#3b82f6] flex items-center justify-center text-white text-[8px]">✓</div>
            <span class="text-xs text-slate-600 ml-2">Check in to flight</span>
            <div class="w-2 h-2 rounded-full bg-orange-400 ml-auto"></div>
          </div>
          <div class="flex items-center p-2 border-b border-slate-100">
            <div class="w-4 h-4 rounded-full bg-[#3b82f6] flex items-center justify-center text-white text-[8px]">✓</div>
            <span class="text-xs text-slate-600 ml-2">Confirm car rental</span>
            <div class="w-2 h-2 rounded-full bg-orange-400 ml-auto"></div>
          </div>
          <div class="bg-white border border-slate-200 rounded p-2 shadow-sm">
            <div class="text-xs text-slate-700 mb-2">Change furnace filter</div>
            <div class="flex space-x-2">
              <span class="bg-[#206bc4] text-white text-[8px] px-2 py-0.5 rounded">Save</span>
              <span class="text-[8px] text-slate-500 py-0.5">Cancel</span>
            </div>
          </div>
          <div class="flex items-center p-2 border-b border-slate-100 opacity-50">
            <div class="w-4 h-4 rounded-full border border-slate-300"></div>
            <span class="text-xs text-slate-600 ml-2">Reschedule dentist appointment</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Callout -->
    <div class="absolute -left-4 top-1/4 w-4 h-px bg-red-300"></div>
    <div class="absolute -left-4 top-1/4 h-32 w-px bg-red-300"></div>
    <div class="absolute top-[calc(25%+136px)] left-[-16px] text-[10px] text-slate-500 w-64">
      Screenshot of smaller device layout
    </div>
  </div>

</div>
```

Or consider taking just a partial screenshot, so you can display it in less space without needing to scale it down:

```html
<!-- Partial Screenshot (Cropped) -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex items-center justify-between mt-12 overflow-hidden">
  
  <div class="w-1/2 pr-8 relative z-10">
    <h2 class="text-xl font-bold text-slate-900 mb-4">Take control of your day</h2>
    <!-- (Same content omitted) -->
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

  <div class="w-1/2 relative flex justify-center">
    <!-- Circular Crop Effect -->
    <div class="w-64 h-64 rounded-full border-4 border-white shadow-xl overflow-hidden relative bg-white">
      <div class="absolute inset-0 bg-white">
        <div class="p-6">
          <div class="text-[10px] font-bold text-slate-900 mb-2 text-center">Today <span class="text-slate-400 font-normal">Dec 11, 2018</span></div>
          <div class="space-y-2">
            <div class="flex items-center p-2 border-b border-slate-100">
              <div class="w-4 h-4 rounded-full bg-[#3b82f6] flex items-center justify-center text-white text-[8px]">✓</div>
              <span class="text-xs text-slate-600 ml-2">Check in to flight</span>
            </div>
            <div class="flex items-center p-2 border-b border-slate-100">
              <div class="w-4 h-4 rounded-full bg-[#3b82f6] flex items-center justify-center text-white text-[8px]">✓</div>
              <span class="text-xs text-slate-600 ml-2">Confirm car rental</span>
            </div>
            <div class="bg-white border border-slate-200 rounded p-2 shadow-sm transform scale-105 origin-center">
              <div class="text-xs text-slate-700 mb-2">Change furnace filter</div>
              <div class="flex space-x-2">
                <span class="bg-[#206bc4] text-white text-[8px] px-2 py-0.5 rounded">Save</span>
                <span class="text-[8px] text-slate-500 py-0.5">Cancel</span>
              </div>
            </div>
            <div class="flex items-center p-2 border-b border-slate-100 opacity-50">
              <div class="w-4 h-4 rounded-full border border-slate-300"></div>
              <span class="text-xs text-slate-600 ml-2">Reschedule dentist appt</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Callout -->
    <div class="absolute -left-4 top-1/2 w-4 h-px bg-red-300"></div>
    <div class="absolute -left-4 top-1/2 h-32 w-px bg-red-300"></div>
    <div class="absolute top-[calc(50%+136px)] left-[-16px] text-[10px] text-slate-500 w-64">
      Screenshot of specific area
    </div>
  </div>

</div>
```

