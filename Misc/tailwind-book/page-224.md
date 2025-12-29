# Add color with accent borders

If you’re not a graphic designer, how do you add that dash of visual flair to your UI that other designs get from beautiful photography or colorful illustrations?

One simple trick that can make a big difference is to add colorful accent borders to parts of your interface that would otherwise feel a bit bland.

For example, across the top of a card:

```html
<!-- Accent Border Example -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Plain Card -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm p-8 flex flex-col items-center text-center">
    <h3 class="text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">Freelancer</h3>
    <p class="text-xs text-slate-500 mb-6 leading-relaxed max-w-[200px]">Perfect for independent designers for prototyping and demonstrations</p>
    
    <div class="w-full bg-slate-50 p-6 mb-6 -mx-8">
      <div class="flex items-baseline justify-center">
        <span class="text-lg text-slate-900 mr-1">$</span>
        <span class="text-5xl font-light text-slate-900">12</span>
      </div>
      <p class="text-[10px] text-slate-500 mt-2 leading-tight">Per month billed annually or $14 month to month</p>
    </div>

    <ul class="text-left text-xs text-slate-600 space-y-3 mb-8 w-full max-w-[200px]">
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> <strong>1</strong> Users</li>
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> <strong>5</strong> Projects</li>
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Download prototypes</li>
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Password protected prototypes</li>
    </ul>

    <button class="w-full border border-slate-300 rounded py-3 text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50">Get Started</button>
  </div>

  <!-- Accent Border Card -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm p-8 flex flex-col items-center text-center border-t-4 border-t-[#38bdf8]">
    <h3 class="text-xs font-bold text-slate-900 uppercase tracking-widest mb-2">Freelancer</h3>
    <p class="text-xs text-slate-500 mb-6 leading-relaxed max-w-[200px]">Perfect for independent designers for prototyping and demonstrations</p>
    
    <div class="w-full bg-slate-50 p-6 mb-6 -mx-8">
      <div class="flex items-baseline justify-center">
        <span class="text-lg text-slate-900 mr-1">$</span>
        <span class="text-5xl font-light text-slate-900">12</span>
      </div>
      <p class="text-[10px] text-slate-500 mt-2 leading-tight">Per month billed annually or $14 month to month</p>
    </div>

    <ul class="text-left text-xs text-slate-600 space-y-3 mb-8 w-full max-w-[200px]">
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> <strong>1</strong> Users</li>
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> <strong>5</strong> Projects</li>
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Download prototypes</li>
      <li class="flex items-center"><svg class="w-3 h-3 text-slate-900 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg> Password protected prototypes</li>
    </ul>

    <button class="w-full border border-slate-300 rounded py-3 text-xs font-bold text-slate-700 uppercase tracking-wider hover:bg-slate-50">Get Started</button>
  </div>

</div>
```

