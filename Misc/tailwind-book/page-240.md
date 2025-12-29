### Use two different background colors

Giving adjacent elements slightly different background colors is usually all you need to create distinction between them.

```html
<!-- Background Color Separation -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white rounded-lg shadow-sm w-full max-w-sm overflow-hidden">
    <div class="p-4 bg-white">
      <h3 class="text-lg font-medium text-slate-900">Contacts</h3>
    </div>
    
    <div class="p-4 bg-[#f1f5f9]">
      <div class="relative">
        <svg class="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        <input type="text" placeholder="Search teams or members" class="w-full border border-slate-300 rounded pl-10 py-2 text-sm text-slate-700 bg-white focus:ring-0">
      </div>
    </div>

    <!-- Callout Line -->
    <div class="absolute bottom-[170px] right-[100px] w-8 h-px bg-red-300"></div>
    <div class="absolute bottom-[170px] right-[100px] w-px h-64 bg-red-300"></div>
    <div class="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 text-[10px] font-mono text-slate-500 whitespace-nowrap">
      background-color: hsl(200, 10%, 94%);
    </div>
    <div class="absolute bottom-[40px] left-1/2 w-px h-8 bg-red-300 transform -translate-x-1/2"></div>
    <div class="absolute bottom-[40px] left-1/2 w-64 h-px bg-red-300 transform -translate-y-full"></div>
    <div class="absolute bottom-[40px] right-[100px] w-px h-32 bg-red-300 transform -translate-y-full"></div>

    <div class="divide-y divide-slate-100">
      <div class="flex items-center justify-between p-4 bg-white">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          <span class="text-sm font-medium text-slate-900">21 Industries</span>
        </div>
        <span class="text-xs text-slate-500">Team</span>
      </div>

      <div class="flex items-center justify-between p-4 bg-[#f0f9ff]">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-[#22c55e]"></div>
          <span class="text-sm font-medium text-[#0369a1]">Darcy Patterson</span>
        </div>
        <span class="text-xs text-slate-500">Member</span>
      </div>

      <div class="flex items-center justify-between p-4 bg-white">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          <span class="text-sm font-medium text-slate-900">Alex Hamilton</span>
        </div>
        <span class="text-xs text-slate-500">Member</span>
      </div>

      <div class="flex items-center justify-between p-4 bg-white">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          <span class="text-sm font-medium text-slate-900">Bowen Group</span>
        </div>
        <span class="text-xs text-slate-500">Team</span>
      </div>

      <div class="flex items-center justify-between p-4 bg-white">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-[#22c55e]"></div>
          <span class="text-sm font-medium text-slate-900">Taylor Smith</span>
        </div>
        <span class="text-xs text-slate-500">Member</span>
      </div>
    </div>

    <div class="p-4 bg-[#f1f5f9] flex justify-end space-x-3">
      <button class="text-slate-500 text-sm font-medium hover:text-slate-700">Cancel</button>
      <button class="bg-[#2563eb] text-white text-sm font-medium px-4 py-2 rounded hover:bg-[#1d4ed8]">Invite</button>
    </div>
  </div>
</div>
```

If you’re already using different background colors in addition to a border, try removing the border; you might not need it.

