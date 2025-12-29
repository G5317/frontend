```html
<!-- Accessibility Fix (Icons) -->
<div class="space-y-8 max-w-2xl mx-auto p-12 bg-white border border-slate-200 shadow-sm flex justify-center">
  <div class="flex space-x-6 w-full max-w-lg">
    
    <!-- Card 1 (Positive) -->
    <div class="bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex-1">
      <div class="flex justify-between items-start mb-2">
        <div>
          <div class="text-[10px] font-bold text-slate-500 uppercase">Monthly Revenue</div>
          <div class="text-xl font-bold text-slate-900">$103K</div>
        </div>
        <div class="flex items-center bg-green-100 text-green-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
          <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
          1.4%
        </div>
      </div>
      <svg class="w-full h-8 text-slate-400" viewBox="0 0 100 25" preserveAspectRatio="none">
         <path d="M0 20 L10 15 L20 18 L30 10 L40 12 L50 5 L60 8 L70 15 L80 10 L90 12 L100 5" fill="none" stroke="currentColor" stroke-width="1" />
         <circle cx="100" cy="5" r="2" fill="currentColor" />
      </svg>
    </div>

    <!-- Card 2 (Negative) -->
    <div class="bg-white rounded-lg shadow-sm border border-slate-100 p-4 flex-1">
      <div class="flex justify-between items-start mb-2">
        <div>
          <div class="text-[10px] font-bold text-slate-500 uppercase">Net Revenue</div>
          <div class="text-xl font-bold text-slate-900">$103K</div>
        </div>
        <div class="flex items-center bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
          <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
          11.1%
        </div>
      </div>
      <svg class="w-full h-8 text-slate-400" viewBox="0 0 100 25" preserveAspectRatio="none">
         <path d="M0 15 L10 12 L20 18 L30 15 L40 20 L50 18 L60 12 L70 15 L80 10 L90 8 L100 15" fill="none" stroke="currentColor" stroke-width="1" />
         <circle cx="100" cy="15" r="2" fill="currentColor" />
      </svg>
    </div>

  </div>
</div>
```

What about something like a graph, where each trend line has a different color?

```html
<!-- Chart Color Blindness Example -->
<div class="space-y-8 max-w-2xl mx-auto p-12 bg-white border border-slate-200 shadow-sm">
  
  <div class="flex space-x-6">
    <!-- Normal Vision -->
    <div class="flex-1 bg-slate-50 p-6 rounded-lg">
      <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Normal Vision</h3>
      <div class="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center">
        <h4 class="text-sm font-bold text-slate-700 mb-6">Leads</h4>
        
        <div class="w-32 h-32 relative mb-6">
          <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
            <circle cx="50" cy="50" r="40" stroke="#3b82f6" stroke-width="12" fill="none" stroke-dasharray="125 251" />
            <circle cx="50" cy="50" r="40" stroke="#10b981" stroke-width="12" fill="none" stroke-dasharray="94 251" stroke-dashoffset="-125" />
            <circle cx="50" cy="50" r="40" stroke="#f97316" stroke-width="12" fill="none" stroke-dasharray="31 251" stroke-dashoffset="-219" />
          </svg>
        </div>

        <div class="w-full space-y-2 text-xs">
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#3b82f6] mr-2"></div>
              <span class="text-slate-600">Sales Associates</span>
            </div>
            <span class="font-bold text-slate-900">50%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#10b981] mr-2"></div>
              <span class="text-slate-600">Online Channels</span>
            </div>
            <span class="font-bold text-slate-900">37.5%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#f97316] mr-2"></div>
              <span class="text-slate-600">Direct Mail</span>
            </div>
            <span class="font-bold text-slate-900">12.5%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Blue-Yellow Color Blindness (Simulated) -->
    <div class="flex-1 bg-slate-50 p-6 rounded-lg">
      <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Blue-Yellow Color Blindness</h3>
      <div class="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center">
        <h4 class="text-sm font-bold text-slate-700 mb-6">Leads</h4>
        
        <div class="w-32 h-32 relative mb-6">
          <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
            <circle cx="50" cy="50" r="40" stroke="#0e7490" stroke-width="12" fill="none" stroke-dasharray="125 251" />
            <circle cx="50" cy="50" r="40" stroke="#0e7490" stroke-width="12" fill="none" stroke-dasharray="94 251" stroke-dashoffset="-125" />
            <circle cx="50" cy="50" r="40" stroke="#f43f5e" stroke-width="12" fill="none" stroke-dasharray="31 251" stroke-dashoffset="-219" />
          </svg>
        </div>

        <div class="w-full space-y-2 text-xs">
          <!-- (Colors simulated to be confusing) -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#0e7490] mr-2"></div>
              <span class="text-slate-600">Sales Associates</span>
            </div>
            <span class="font-bold text-slate-900">50%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#0e7490] mr-2"></div>
              <span class="text-slate-600">Online Channels</span>
            </div>
            <span class="font-bold text-slate-900">37.5%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#f43f5e] mr-2"></div>
              <span class="text-slate-600">Direct Mail</span>
            </div>
            <span class="font-bold text-slate-900">12.5%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

In situations like this, try relying on *contrast* instead of using completely different colors. It’s much easier for someone who’s colorblind to tell the

