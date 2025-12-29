# Don’t rely on color alone

Color can be a fantastic way to enhance information and make it easier to understand, but be careful not to *rely* on it, or users with color blindness will have a hard time interpreting your UI.

Take these metric cards for example. With this design, someone who is red-green colorblind can’t easily tell if a metric has gotten better or worse:

```html
<!-- Color Blindness Issue Example -->
<div class="space-y-8 max-w-2xl mx-auto p-12 bg-white border border-slate-200 shadow-sm">
  
  <div>
    <h3 class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Normal Vision</h3>
    <div class="flex space-x-6">
      <!-- Card 1 -->
      <div class="bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex-1">
        <div class="flex justify-between items-start mb-2">
          <div>
            <div class="text-[10px] font-bold text-slate-500 uppercase">Monthly Revenue</div>
            <div class="text-xl font-bold text-slate-900">$103K</div>
          </div>
          <span class="bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">1.4%</span>
        </div>
        <!-- Chart (Simulated) -->
        <svg class="w-full h-8 text-slate-400" viewBox="0 0 100 25" preserveAspectRatio="none">
           <path d="M0 20 L10 15 L20 18 L30 10 L40 12 L50 5 L60 8 L70 15 L80 10 L90 12 L100 5" fill="none" stroke="currentColor" stroke-width="1" />
           <circle cx="100" cy="5" r="2" fill="currentColor" />
        </svg>
      </div>

      <!-- Card 2 -->
      <div class="bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex-1">
        <div class="flex justify-between items-start mb-2">
          <div>
            <div class="text-[10px] font-bold text-slate-500 uppercase">Net Revenue</div>
            <div class="text-xl font-bold text-slate-900">$103K</div>
          </div>
          <span class="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">11.1%</span>
        </div>
        <!-- Chart (Simulated) -->
        <svg class="w-full h-8 text-slate-400" viewBox="0 0 100 25" preserveAspectRatio="none">
           <path d="M0 15 L10 12 L20 18 L30 15 L40 20 L50 18 L60 12 L70 15 L80 10 L90 8 L100 15" fill="none" stroke="currentColor" stroke-width="1" />
           <circle cx="100" cy="15" r="2" fill="currentColor" />
        </svg>
      </div>
    </div>
  </div>

  <div>
    <h3 class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Red-Green Color Blindness</h3>
    <div class="flex space-x-6 grayscale opacity-80"> <!-- Simulated Color Blindness -->
      <!-- Card 1 -->
      <div class="bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex-1">
        <div class="flex justify-between items-start mb-2">
          <div>
            <div class="text-[10px] font-bold text-slate-500 uppercase">Monthly Revenue</div>
            <div class="text-xl font-bold text-slate-900">$103K</div>
          </div>
          <span class="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">1.4%</span>
        </div>
        <svg class="w-full h-8 text-slate-400" viewBox="0 0 100 25" preserveAspectRatio="none">
           <path d="M0 20 L10 15 L20 18 L30 10 L40 12 L50 5 L60 8 L70 15 L80 10 L90 12 L100 5" fill="none" stroke="currentColor" stroke-width="1" />
           <circle cx="100" cy="5" r="2" fill="currentColor" />
        </svg>
      </div>

      <!-- Card 2 -->
      <div class="bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex-1">
        <div class="flex justify-between items-start mb-2">
          <div>
            <div class="text-[10px] font-bold text-slate-500 uppercase">Net Revenue</div>
            <div class="text-xl font-bold text-slate-900">$103K</div>
          </div>
          <span class="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">1.4%</span> <!-- Simulating confusion -->
        </div>
        <svg class="w-full h-8 text-slate-400" viewBox="0 0 100 25" preserveAspectRatio="none">
           <path d="M0 15 L10 12 L20 18 L30 15 L40 20 L50 18 L60 12 L70 15 L80 10 L90 8 L100 15" fill="none" stroke="currentColor" stroke-width="1" />
           <circle cx="100" cy="15" r="2" fill="currentColor" />
        </svg>
      </div>
    </div>
  </div>

</div>
```

An easy fix for this is to also communicate that information in some other way, like by adding icons to indicate if the change is positive or negative.

