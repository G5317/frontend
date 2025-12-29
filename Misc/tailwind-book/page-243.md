But who says a dropdown needs to be a boring list of links? It’s just a floating box on the screen, you can do anything you want with it.

Break it into sections, use multiple columns, add supporting text or colorful icons — do something fun with it!

```html
<!-- Rich Dropdown -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center h-96">
  <div class="relative">
    <div class="flex space-x-8 text-sm font-bold text-[#1e3a8a] mb-2">
      <span class="text-[#0284c7]">Features</span>
      <span>Pricing</span>
      <span>Company</span>
    </div>
    
    <div class="absolute top-8 left-1/2 transform -translate-x-1/2 w-[500px] bg-white rounded-xl shadow-xl border border-slate-100 z-10 overflow-hidden">
      <!-- Arrow -->
      <div class="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-slate-100 rotate-45"></div>
      
      <div class="p-6 grid grid-cols-2 gap-8">
        <a href="#" class="group">
          <div class="flex items-center mb-1">
            <svg class="w-5 h-5 text-[#0284c7] mr-3 group-hover:text-[#0369a1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            <span class="font-bold text-slate-900 text-sm">Engagement</span>
            <span class="bg-[#fcd34d] text-[#92400e] text-[10px] font-bold px-1.5 py-0.5 rounded ml-2">NEW</span>
          </div>
          <p class="text-xs text-slate-500 ml-8">Measure actions users take</p>
        </a>

        <a href="#" class="group">
          <div class="flex items-center mb-1">
            <svg class="w-5 h-5 text-[#0284c7] mr-3 group-hover:text-[#0369a1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
            <span class="font-bold text-slate-900 text-sm">Notifications</span>
          </div>
          <p class="text-xs text-slate-500 ml-8">Keep customers informed</p>
        </a>

        <a href="#" class="group">
          <div class="flex items-center mb-1">
            <svg class="w-5 h-5 text-[#0284c7] mr-3 group-hover:text-[#0369a1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span class="font-bold text-slate-900 text-sm">Funnel</span>
          </div>
          <p class="text-xs text-slate-500 ml-8">Pinpoint lost conversions</p>
        </a>

        <a href="#" class="group">
          <div class="flex items-center mb-1">
            <svg class="w-5 h-5 text-[#0284c7] mr-3 group-hover:text-[#0369a1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            <span class="font-bold text-slate-900 text-sm">Forcasting</span>
          </div>
          <p class="text-xs text-slate-500 ml-8">Plan for the future</p>
        </a>

        <a href="#" class="group">
          <div class="flex items-center mb-1">
            <svg class="w-5 h-5 text-[#0284c7] mr-3 group-hover:text-[#0369a1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            <span class="font-bold text-slate-900 text-sm">Automations</span>
          </div>
          <p class="text-xs text-slate-500 ml-8">Create your own custom rules</p>
        </a>

        <a href="#" class="group">
          <div class="flex items-center mb-1">
            <svg class="w-5 h-5 text-[#0284c7] mr-3 group-hover:text-[#0369a1]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
            <span class="font-bold text-slate-900 text-sm">Control Center</span>
          </div>
          <p class="text-xs text-slate-500 ml-8">Everything needed in one view</p>
        </a>
      </div>

      <div class="bg-slate-50 p-6 space-y-4">
        <a href="#" class="flex items-center text-xs text-slate-600 font-medium hover:text-[#0284c7]">
          <svg class="w-4 h-4 mr-3 text-[#0284c7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          <span class="font-bold text-[#1e3a8a] mr-2">Documentation</span> Start integrating products and tools
        </a>
        <a href="#" class="flex items-center text-xs text-slate-600 font-medium hover:text-[#0284c7]">
          <svg class="w-4 h-4 mr-3 text-[#0284c7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"></path></svg>
          <span class="font-bold text-[#1e3a8a] mr-2">Full API Reference</span> Official libraries for our API
        </a>
        <a href="#" class="flex items-center text-xs text-slate-600 font-medium hover:text-[#0284c7]">
          <svg class="w-4 h-4 mr-3 text-[#0284c7]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
          <span class="font-bold text-[#1e3a8a] mr-2">Open Source</span> Giving back to the community
        </a>
      </div>
    </div>
  </div>
</div>
```

And don’t just stop at dropdowns; what about something like a table?

