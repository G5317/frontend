difference between light and dark than it is for them to tell the difference between two distinct colors.

```html
<!-- Chart Contrast Example (Good) -->
<div class="space-y-8 max-w-2xl mx-auto p-12 bg-white border border-slate-200 shadow-sm">
  
  <div class="flex space-x-6">
    <!-- Normal Vision -->
    <div class="flex-1 bg-slate-50 p-6 rounded-lg">
      <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Normal Vision</h3>
      <div class="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center">
        <h4 class="text-sm font-bold text-slate-700 mb-6">Leads</h4>
        
        <div class="w-32 h-32 relative mb-6">
          <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
            <circle cx="50" cy="50" r="40" stroke="#93c5fd" stroke-width="12" fill="none" stroke-dasharray="125 251" />
            <circle cx="50" cy="50" r="40" stroke="#3b82f6" stroke-width="12" fill="none" stroke-dasharray="94 251" stroke-dashoffset="-125" />
            <circle cx="50" cy="50" r="40" stroke="#1e3a8a" stroke-width="12" fill="none" stroke-dasharray="31 251" stroke-dashoffset="-219" />
          </svg>
        </div>

        <div class="w-full space-y-2 text-xs">
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#93c5fd] mr-2"></div>
              <span class="text-slate-600">Sales Associates</span>
            </div>
            <span class="font-bold text-slate-900">50%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#3b82f6] mr-2"></div>
              <span class="text-slate-600">Online Channels</span>
            </div>
            <span class="font-bold text-slate-900">37.5%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#1e3a8a] mr-2"></div>
              <span class="text-slate-600">Direct Mail</span>
            </div>
            <span class="font-bold text-slate-900">12.5%</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Blue-Yellow Color Blindness (Simulated - Contrast Preserved) -->
    <div class="flex-1 bg-slate-50 p-6 rounded-lg">
      <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Blue-Yellow Color Blindness</h3>
      <div class="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center">
        <h4 class="text-sm font-bold text-slate-700 mb-6">Leads</h4>
        
        <div class="w-32 h-32 relative mb-6">
          <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
            <circle cx="50" cy="50" r="40" stroke="#94a3b8" stroke-width="12" fill="none" stroke-dasharray="125 251" />
            <circle cx="50" cy="50" r="40" stroke="#475569" stroke-width="12" fill="none" stroke-dasharray="94 251" stroke-dashoffset="-125" />
            <circle cx="50" cy="50" r="40" stroke="#0f172a" stroke-width="12" fill="none" stroke-dasharray="31 251" stroke-dashoffset="-219" />
          </svg>
        </div>

        <div class="w-full space-y-2 text-xs">
          <!-- (Contrast preserved in greyscale simulation) -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#94a3b8] mr-2"></div>
              <span class="text-slate-600">Sales Associates</span>
            </div>
            <span class="font-bold text-slate-900">50%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#475569] mr-2"></div>
              <span class="text-slate-600">Online Channels</span>
            </div>
            <span class="font-bold text-slate-900">37.5%</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="w-3 h-3 rounded-full bg-[#0f172a] mr-2"></div>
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

Always use color to support something that your design is already saying; never use it as the only means of communication.

