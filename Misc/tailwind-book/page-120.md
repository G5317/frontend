When you align mixed font sizes by their baseline, you’re taking advantage of an alignment reference that your eyes already perceive.

```html
<!-- Correct Baseline Alignment -->
<div class="flex justify-center p-12 bg-slate-50">
  <div class="bg-white rounded-lg shadow-lg p-6 w-80 relative">
    <div class="flex items-baseline justify-between mb-6">
      <h3 class="text-lg font-bold text-slate-900">Who to follow</h3>
      <div class="flex items-center space-x-2 text-xs font-bold text-[#008cc9]">
        <a href="#" class="hover:underline">Refresh</a>
        <span class="text-slate-300">•</span>
        <a href="#" class="hover:underline">See all</a>
      </div>
    </div>

    <!-- Baseline Indicator -->
    <div class="absolute top-[42px] left-[-20px] w-[340px] h-px border-t border-red-300 border-dashed pointer-events-none"></div>
    <div class="absolute top-[42px] left-[-20px] transform -translate-x-full pr-2 text-[10px] font-mono text-slate-500 whitespace-nowrap translate-y-[2px]">align-items: baseline;</div>

    <div class="space-y-6">
      <div class="flex items-center space-x-3">
        <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Amber Matthews" class="w-12 h-12 rounded-full">
        <div class="flex-1">
          <div class="font-bold text-slate-900 text-sm">Amber Matthews</div>
          <div class="text-slate-500 text-xs">6 mutual friends</div>
        </div>
        <button class="text-xs font-bold text-slate-500 border border-slate-300 rounded-full px-3 py-1 hover:bg-slate-50">FOLLOW</button>
      </div>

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

The result is a simpler, cleaner look than what you get when you center two pieces of text and offset their baselines.

