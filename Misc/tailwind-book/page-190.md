# Even flat designs can have depth

When most people talk about “flat design”, they mean designing without shadows, gradients, or any other effects that try to mimic how light interacts with things in the real-world.

```html
<!-- Flat Design Example -->
<div class="max-w-3xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 pb-12 flex justify-center">
  <div class="w-full max-w-2xl bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden">
    <div class="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white">
      <div class="w-64">
        <div class="relative">
          <svg class="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" placeholder="Search" class="w-full bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-0">
        </div>
      </div>
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-10 h-10 rounded-full border-2 border-white shadow-sm">
        <button class="bg-[#5c9ce6] text-white font-bold text-sm py-2 px-4 rounded-md flex items-center">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
          New Post
        </button>
      </div>
    </div>

    <div class="flex bg-slate-50 p-6 space-x-6">
      <!-- Main Feed -->
      <div class="flex-1 space-y-6">
        <div class="bg-white border border-slate-200 rounded-lg p-6">
          <div class="flex justify-between items-start mb-4">
            <div class="h-4 bg-slate-100 rounded w-1/3"></div>
            <div class="flex space-x-2 text-slate-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
          </div>
          <div class="h-20 bg-slate-50 rounded mb-4"></div>
          <div class="flex items-center justify-between">
            <div class="flex space-x-4 text-slate-400 text-sm font-bold">
              <div class="flex items-center"><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg> 17</div>
              <div class="flex items-center"><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg> Share</div>
            </div>
            <span class="text-xs text-slate-400">8h ago</span>
          </div>
        </div>
        
        <!-- (Second card simulated) -->
        <div class="bg-white border border-slate-200 rounded-lg p-6 h-32 relative overflow-hidden">
           <div class="absolute inset-0 bg-white opacity-50"></div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="w-64 space-y-6">
        <div class="bg-white border border-slate-200 rounded-lg p-4">
          <div class="flex justify-between items-center mb-4">
            <h3 class="font-bold text-slate-900 text-sm">Who to follow</h3>
            <a href="#" class="text-xs font-bold text-[#5c9ce6]">View all</a>
          </div>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Spencer" class="w-8 h-8 rounded-full mr-3">
                <div>
                  <div class="text-xs font-bold text-slate-900">Spencer Mendez</div>
                  <div class="text-[10px] text-slate-500">@spencermendez</div>
                </div>
              </div>
              <svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <!-- ... more items ... -->
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

But the most effective flat designs still convey depth, they just do it in a different way.

