When there’s a decent amount of space between the different font sizes it often won’t look bad enough to catch your attention, but when the text is close together the awkward alignment becomes more obvious:

```html
<!-- Awkward Vertical Alignment (Close Together) -->
<div class="flex justify-center p-12 bg-slate-50">
  <div class="bg-white rounded-lg shadow-lg p-6 w-80 relative">
    <div class="flex items-center justify-between mb-6">
      <div class="flex items-center">
        <h3 class="text-lg font-bold text-slate-900 mr-2">Who to follow</h3>
        <div class="flex items-center space-x-1 text-xs font-bold text-[#008cc9]">
          <a href="#" class="hover:underline">Refresh</a>
          <span class="text-slate-300">•</span>
          <a href="#" class="hover:underline">See all</a>
        </div>
      </div>
    </div>

    <!-- Center Line Indicator -->
    <div class="absolute top-[42px] left-[-20px] w-[180px] h-px border-t border-red-300 border-dashed pointer-events-none"></div>
    <div class="absolute top-[42px] left-[-20px] transform -translate-x-full pr-2 text-[10px] font-mono text-slate-500 whitespace-nowrap">align-items: center;</div>

    <div class="space-y-6">
      <!-- (Same list as before) -->
      <div class="flex items-center space-x-3">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Amber Matthews" class="w-12 h-12 rounded-full">
        <div class="flex-1">
          <div class="font-bold text-slate-900 text-sm">Amber Matthews</div>
          <div class="text-slate-500 text-xs">6 mutual friends</div>
        </div>
        <button class="text-xs font-bold text-slate-500 border border-slate-300 rounded-full px-3 py-1 hover:bg-slate-50">FOLLOW</button>
      </div>
      <!-- ... -->
       <div class="flex items-center space-x-3">
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Russell Robertson" class="w-12 h-12 rounded-full">
        <div class="flex-1">
          <div class="font-bold text-slate-900 text-sm">Russell Robertson</div>
          <div class="text-slate-500 text-xs">2 mutual friends</div>
        </div>
        <button class="text-xs font-bold text-slate-500 border border-slate-300 rounded-full px-3 py-1 hover:bg-slate-50">FOLLOW</button>
      </div>
       <div class="flex items-center space-x-3">
        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Kathleen Ellis" class="w-12 h-12 rounded-full">
        <div class="flex-1">
          <div class="font-bold text-slate-900 text-sm">Kathleen Ellis</div>
          <div class="text-slate-500 text-xs">2 mutual friends</div>
        </div>
        <button class="text-xs font-bold text-slate-500 border border-slate-300 rounded-full px-3 py-1 hover:bg-slate-50">FOLLOW</button>
      </div>
    </div>
  </div>
</div>
```

A better approach is to align mixed font sizes by their *baseline*, which is the imaginary line that letters rest on:

```html
<!-- Baseline Diagram -->
<div class="max-w-2xl mx-auto p-12 border border-slate-200 bg-white shadow-sm flex items-center justify-center relative">
  <span class="text-6xl font-sans tracking-wide text-slate-900 relative z-10">typography</span>
  <div class="absolute bottom-[58px] left-[50px] w-[450px] h-px bg-red-500 z-0"></div>
  <span class="absolute bottom-[58px] left-[50px] text-xs font-medium text-slate-700 -translate-y-full pb-1">baseline</span>
</div>
```

