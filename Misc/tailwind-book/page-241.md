### Add extra spacing

What better way to create separation between elements than to simply increase the separation?

```html
<!-- Extra Spacing Example -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white rounded-lg shadow-sm w-full max-w-sm overflow-hidden p-6">
    <div class="mb-6">
      <h3 class="text-lg font-medium text-slate-900">Contacts</h3>
    </div>
    
    <div class="mb-6">
      <div class="relative">
        <svg class="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        <input type="text" placeholder="Search teams or members" class="w-full border-none rounded pl-10 py-2 text-sm text-slate-700 bg-[#f1f5f9] focus:ring-0">
      </div>
    </div>

    <div class="space-y-1.5">
      <div class="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          <span class="text-sm font-medium text-slate-900">21 Industries</span>
        </div>
        <span class="text-xs text-slate-500">Team</span>
      </div>

      <div class="flex items-center justify-between p-3 bg-[#f0f9ff] rounded-lg">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-[#22c55e]"></div>
          <span class="text-sm font-medium text-[#0369a1]">Darcy Patterson</span>
        </div>
        <span class="text-xs text-slate-500">Member</span>
      </div>

      <div class="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          <span class="text-sm font-medium text-slate-900">Alex Hamilton</span>
        </div>
        <span class="text-xs text-slate-500">Member</span>
      </div>

      <div class="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-slate-300"></div>
          <span class="text-sm font-medium text-slate-900">Bowen Group</span>
        </div>
        <span class="text-xs text-slate-500">Team</span>
      </div>

      <div class="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 relative">
        <div class="flex items-center space-x-3">
          <div class="w-2 h-2 rounded-full bg-[#22c55e]"></div>
          <span class="text-sm font-medium text-slate-900">Taylor Smith</span>
        </div>
        <span class="text-xs text-slate-500">Member</span>

        <!-- Callout Line -->
        <div class="absolute bottom-0 right-[-40px] w-8 h-px bg-red-300"></div>
        <div class="absolute bottom-0 right-[-40px] w-px h-16 bg-red-300"></div>
        <div class="absolute bottom-[-64px] right-[-40px] w-16 h-px bg-red-300 transform -translate-x-full"></div>
        <div class="absolute bottom-[-80px] right-[40px] text-[10px] font-mono text-slate-500">margin-bottom: 6px;</div>
      </div>
    </div>

    <div class="mt-6 flex justify-end space-x-3">
      <button class="text-slate-500 text-sm font-medium hover:text-slate-700">Cancel</button>
      <button class="bg-[#2563eb] text-white text-sm font-medium px-4 py-2 rounded hover:bg-[#1d4ed8] shadow-sm">Invite</button>
    </div>
  </div>
</div>
```

Spacing things further apart is a great way to create distinction between groups of elements without introducing any new UI at all.

