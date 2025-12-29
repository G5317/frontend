Large shadows are great for modal dialogs, where you really want to capture the user’s attention:

```html
<!-- Large Shadow (Modal) Example -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <div class="w-1/2 bg-slate-50 border border-slate-200 shadow-sm rounded-lg overflow-hidden h-64 relative flex items-center justify-center">
    <!-- Background Content (Faded) -->
    <div class="absolute inset-0 p-6 opacity-30">
      <div class="text-sm font-medium text-slate-500 mb-1">Email address</div>
      <div class="h-8 border border-slate-300 rounded mb-4"></div>
      <div class="text-sm font-medium text-slate-500 mb-1">Password</div>
      <div class="h-8 border border-slate-300 rounded mb-4"></div>
    </div>

    <!-- Modal (No Shadow) -->
    <div class="bg-white border border-slate-200 rounded-lg p-6 w-64 text-center">
      <div class="w-10 h-10 bg-[#e0f2fe] rounded-full flex items-center justify-center text-[#0ea5e9] mx-auto mb-4">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
      </div>
      <h3 class="text-sm font-bold text-slate-900 mb-2">The page is password protected.</h3>
      <p class="text-xs text-slate-500 mb-4">Please enter a valid password to access this page.</p>
      <div class="flex">
        <input type="password" value="•••••" class="flex-1 border border-r-0 border-slate-300 rounded-l p-2 text-sm bg-slate-50 text-center tracking-widest">
        <button class="bg-[#3b82f6] text-white px-3 rounded-r">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    </div>
  </div>

  <div class="w-1/2 bg-slate-50 border border-slate-200 shadow-sm rounded-lg overflow-hidden h-64 relative flex items-center justify-center">
    <!-- Background Content (Faded) -->
    <div class="absolute inset-0 p-6 opacity-30">
      <div class="text-sm font-medium text-slate-500 mb-1">Email address</div>
      <div class="h-8 border border-slate-300 rounded mb-4"></div>
      <div class="text-sm font-medium text-slate-500 mb-1">Password</div>
      <div class="h-8 border border-slate-300 rounded mb-4"></div>
    </div>

    <!-- Modal (Large Shadow) -->
    <div class="bg-white border border-slate-200 rounded-lg p-6 w-64 text-center relative" style="box-shadow: 0 15px 35px rgba(0,0,0,0.2), 0 5px 15px rgba(0,0,0,0.1);">
      <div class="w-10 h-10 bg-[#e0f2fe] rounded-full flex items-center justify-center text-[#0ea5e9] mx-auto mb-4">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
      </div>
      <h3 class="text-sm font-bold text-slate-900 mb-2">The page is password protected.</h3>
      <p class="text-xs text-slate-500 mb-4">Please enter a valid password to access this page.</p>
      <div class="flex">
        <input type="password" value="•••••" class="flex-1 border border-r-0 border-slate-300 rounded-l p-2 text-sm bg-slate-50 text-center tracking-widest">
        <button class="bg-[#3b82f6] text-white px-3 rounded-r">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>

      <!-- Code Highlight -->
      <div class="absolute bottom-[-40px] right-0 text-[10px] font-mono text-slate-500 w-full text-right">
        box-shadow: 0 15px 35px hsla(0,0%,.2);
      </div>
      <div class="absolute bottom-[-32px] right-[80px]">
        <div class="w-px h-8 bg-red-300"></div>
      </div>
    </div>
  </div>

</div>
```

### Establishing an elevation system

Just like with color, typography, spacing, and sizing, defining a fixed set of shadows will speed up your workflow and help maintain consistency in your designs.

You don’t need a ton of different shadows — five options is usually plenty.

