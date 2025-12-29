# Shadows can have two parts

Ever inspected a really nice shadow on a site and noticed they were actually using *two* shadows?

```html
<!-- Two Shadows Example -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="relative">
    <div class="bg-white rounded-xl overflow-hidden w-80 relative z-10" style="box-shadow: 0 4px 6px hsla(0,0%,0%,.07), 0 5px 15px hsla(0,0%,0%,.1);">
      <div class="p-6 border-b border-slate-100 flex justify-between items-start">
        <div>
          <h3 class="font-bold text-slate-900 text-lg mb-1">Agile Mornings</h3>
          <p class="text-sm text-slate-500">Workplace One</p>
        </div>
        <div class="bg-[#f0f4f8] rounded-full p-1 flex items-center">
          <div class="w-4 h-4 bg-[#6366f1] rounded-full mr-1"></div>
          <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
        </div>
      </div>
      
      <div class="p-6 border-b border-slate-100 flex space-x-4">
        <svg class="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
        <div>
          <div class="text-sm text-slate-900 mb-1">June 28, 2018  8:30 AM to 9:30 AM</div>
          <div class="text-xs text-slate-500">Repeats every 3 weeks</div>
        </div>
      </div>

      <div class="p-6 border-b border-slate-100 text-sm text-slate-500">
        <strong class="text-slate-900">26</strong> people are going to this event
      </div>

      <div class="p-6 flex items-center space-x-3 text-sm text-slate-700">
        <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>Accepted</span>
      </div>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[-40px] left-1/2 transform -translate-x-1/2 text-[10px] font-mono text-slate-500 text-center whitespace-nowrap">
      box-shadow: 0 4px 6px hsla(0,0%,.07), 0 5px 15px hsla(0,0%,0%,.1);
    </div>
    <div class="absolute bottom-[-32px] left-1/2 transform -translate-x-1/2">
      <div class="w-px h-8 bg-red-300"></div>
    </div>
  </div>
</div>
```

There’s a method to this madness, and it’s actually pretty simple and makes a lot of sense.

When you see someone combining two shadows, they’re not just experimenting randomly until things look nice, they’re using each shadow to do a specific job.

The first shadow is larger and softer, with a considerable vertical offset and large blur radius. It simulates the shadow cast behind an object by a direct light source.

