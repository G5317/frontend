# Don’t overlook empty states

Imagine you’re designing a new feature for an app you’re working on.

You’ve spent a ton of time crafting the perfect realistic sample data, picking out usernames and avatars, and putting together a beautiful and electrifying screen.

```html
<!-- Populated State Example -->
<div class="flex justify-center p-12 bg-white">
  <div class="w-[375px] h-[667px] bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden relative">
    <div class="h-6 bg-white w-full absolute top-0 z-20"></div>
    
    <div class="p-4 pt-12 h-full overflow-y-auto">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-xl font-bold text-slate-900">Contacts</h1>
        <button class="text-purple-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
        </button>
      </div>

      <div class="relative mb-6">
        <svg class="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        <input type="text" placeholder="Search" class="w-full bg-slate-100 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-500">
      </div>

      <div class="divide-y divide-slate-100">
        <div class="flex items-center py-4">
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Maria" class="w-10 h-10 rounded-full mr-3">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-medium text-slate-900 truncate">Maria Schmidt</h3>
              <span class="text-xs text-slate-500">8:40 PM</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-xs text-[#6366f1] truncate">Typing...</p>
              <span class="bg-[#6366f1] text-white text-[10px] font-bold px-1.5 rounded-full min-w-[1.25rem] text-center">1</span>
            </div>
          </div>
        </div>

        <div class="flex items-center py-4">
          <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Diane" class="w-10 h-10 rounded-full mr-3">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-medium text-slate-900 truncate">Diane White</h3>
              <span class="text-xs text-slate-500">4:27 PM</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-xs text-slate-500 truncate">See you tomorrow!</p>
              <span class="bg-[#6366f1] text-white text-[10px] font-bold px-1.5 rounded-full min-w-[1.25rem] text-center">2</span>
            </div>
          </div>
        </div>

        <div class="flex items-center py-4">
          <img src="https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Stephanie" class="w-10 h-10 rounded-full mr-3">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-medium text-slate-900 truncate">Stephanie Kelley</h3>
              <span class="text-xs text-slate-500">Wed</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-xs text-slate-500 truncate">That's a good idea. Thanks!</p>
              <svg class="w-4 h-4 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" opacity="0.5"></path></svg>
            </div>
          </div>
        </div>

        <div class="flex items-center py-4">
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Mildred" class="w-10 h-10 rounded-full mr-3">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-medium text-slate-900 truncate">Mildred Guerrero</h3>
              <span class="text-xs text-slate-500">Tue</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-xs text-slate-500 truncate">Hey! What time do you want me to pick...</p>
              <svg class="w-4 h-4 text-[#8b5cf6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" opacity="0.5"></path></svg>
            </div>
          </div>
        </div>

        <div class="flex items-center py-4">
          <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Alex" class="w-10 h-10 rounded-full mr-3">
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-baseline mb-1">
              <h3 class="text-sm font-medium text-slate-900 truncate">Alex Witmer</h3>
              <span class="text-xs text-slate-500">Tue</span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-xs text-slate-500 truncate">Thanks! Cya</p>
              <svg class="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

