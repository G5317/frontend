You can solve this problem by *flipping the contrast*. Instead of using light text on a dark colored background, use dark colored text on a light colored background:

```html
<!-- Flipped Contrast Examples -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden p-8">
  
  <div class="divide-y divide-slate-100">
    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Molly Sanders" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Molly Sanders</div>
          <div class="text-xs text-slate-500">VP of Sales</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#ccfbf1] text-[#0f766e] text-xs font-bold px-3 py-1 rounded-full">Approved</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">9.01 (AAA)</span>
      </div>
    </div>

    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Michael Roberts" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Michael Roberts</div>
          <div class="text-xs text-slate-500">Advisory Board</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#fef3c7] text-[#92400e] text-xs font-bold px-3 py-1 rounded-full">Awaiting Approval</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">9.78 (AAA)</span>
      </div>
    </div>

    <div class="py-4 flex items-center justify-between">
      <div class="flex items-center space-x-4">
        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Devin Childs" class="w-10 h-10 rounded-full">
        <div>
          <div class="text-sm font-bold text-slate-900">Devin Childs</div>
          <div class="text-xs text-slate-500">Marketing Manager</div>
        </div>
      </div>
      
      <div class="relative">
        <span class="bg-[#fee2e2] text-[#991b1b] text-xs font-bold px-3 py-1 rounded-full">Declined</span>
        <div class="absolute top-1/2 left-full w-16 h-px bg-red-300 ml-2"></div>
        <span class="absolute top-1/2 left-full ml-20 text-[10px] font-bold text-slate-900 -translate-y-1/2 whitespace-nowrap">12.32 (AAA)</span>
      </div>
    </div>
  </div>
</div>
```

The color is still there to help support the text, but it’s way less in-your-face and doesn’t interfere as much with other actions on the page.

### Rotating the hue

Even harder than white text on a colored background is *colored* text on a colored background. You’ll run into this situation when you’re trying to pick a color for some secondary text inside a dark-colored panel.

If you start by taking the background color and simply adjusting the lightness and saturation, you’ll find that it’s hard to meet the recommended contrast ratio without getting very close to pure white.

