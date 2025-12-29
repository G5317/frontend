# Everything has an intended size

Everyone knows that scaling bitmap images to larger than their original size is a bad idea — they immediately feel “fuzzy” and lose their definition.

```html
<!-- Blurry Scaling Example -->
<div class="flex justify-center space-x-12 p-12 bg-white items-center">
  <div class="flex items-center space-x-2">
    <div class="w-8 h-8 rounded-full bg-[#206bc4] flex items-center justify-center">
      <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M6 4l10 6-10 6V4z"></path></svg>
    </div>
    <span class="font-bold text-slate-900 text-lg">Playback</span>
  </div>

  <div class="flex items-center space-x-4 opacity-50 filter blur-[1px] transform scale-150 origin-left">
    <div class="w-12 h-12 rounded-full bg-[#206bc4] flex items-center justify-center">
      <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M6 4l10 6-10 6V4z"></path></svg>
    </div>
    <span class="font-bold text-slate-900 text-2xl">Playback</span>
  </div>
</div>
```

But that’s not the only way you can go wrong with scaling, even when you think you’re playing it safe.

### Don’t scale up icons

If you’re designing something that could use some large icons (*like maybe the “features” section of a landing page*), you might instinctively grab your favorite SVG icon set and bump up the size until they fit your needs.

They’re vector images after all, so the quality isn’t going to suffer if you increase the size, right?

```html
<!-- Scaled Up Icons (Questionable) -->
<div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm overflow-hidden">
  <div class="h-32 bg-[#4b6b90]"></div>
  
  <div class="p-8 grid grid-cols-3 gap-8">
    <div class="flex items-start space-x-4">
      <!-- Scaled Up Icon -->
      <svg class="w-12 h-12 text-slate-700" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path></svg>
      <div>
        <h3 class="font-bold text-slate-900 text-sm mb-1">Automatic rebalancing</h3>
        <p class="text-xs text-slate-500 leading-relaxed">Adjust as the market changes</p>
      </div>
    </div>

    <div class="flex items-start space-x-4">
      <svg class="w-12 h-12 text-slate-700" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
      <div>
        <h3 class="font-bold text-slate-900 text-sm mb-1">Dividend reinvesting</h3>
        <p class="text-xs text-slate-500 leading-relaxed">Earn more as you grow</p>
      </div>
    </div>

    <div class="flex items-start space-x-4">
      <svg class="w-12 h-12 text-slate-700" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path></svg>
      <div>
        <h3 class="font-bold text-slate-900 text-sm mb-1">Advice from experts</h3>
        <p class="text-xs text-slate-500 leading-relaxed">Advisors are ready to help</p>
      </div>
    </div>
  </div>
</div>
```

