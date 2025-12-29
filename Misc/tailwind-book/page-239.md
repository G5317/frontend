### Use a box shadow

Box shadows do a great job of outlining an element like a border would, but can be more subtle and accomplish the same goal without being as distracting.

```html
<!-- Box Shadow Instead of Border -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white rounded-lg w-full max-w-sm overflow-hidden" style="box-shadow: 0 5px 15px 0 hsla(0, 0%, 0%, 0.15);">
    <div class="p-4 border-b border-slate-100">
      <h3 class="text-lg font-medium text-slate-900">Contacts</h3>
    </div>
    
    <div class="p-4 border-b border-slate-100 bg-slate-50">
      <div class="relative">
        <svg class="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        <input type="text" placeholder="Search teams or members" class="w-full border border-slate-300 rounded pl-10 py-2 text-sm text-slate-700 focus:ring-0">
      </div>
    </div>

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

    <div class="p-4 bg-white border-t border-slate-100 flex justify-end space-x-3">
      <button class="text-slate-500 text-sm font-medium hover:text-slate-700">Cancel</button>
      <button class="bg-[#2563eb] text-white text-sm font-medium px-4 py-2 rounded hover:bg-[#1d4ed8]">Invite</button>
    </div>
  </div>

  <div class="absolute bottom-12 left-1/2 transform -translate-x-1/2 text-[10px] font-mono text-slate-500">
    box-shadow: 0 5px 15px 0 hsla(0, 0%, 0%, 0.15);
  </div>
  <div class="absolute bottom-[100px] left-1/2 transform -translate-x-1/2 w-px h-8 bg-red-300"></div>
</div>
```

This approach works best when the element you are applying the box shadow to is not the same color as the background.

