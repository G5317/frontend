```html
<!-- Line Length Variations -->
<div class="space-y-12 max-w-4xl mx-auto">
  
  <div class="flex items-start">
    <div class="w-1/3 pr-8 text-sm font-medium text-slate-900 pt-1">
      55 - 65 characters per line
    </div>
    <div class="w-2/3 max-w-md">
      <p class="text-xs text-slate-600 leading-relaxed">
        There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
      </p>
      <div class="h-px bg-slate-200 w-full mt-8"></div>
    </div>
  </div>

  <div class="flex items-start">
    <div class="w-1/3 pr-8 text-sm font-medium text-slate-900 pt-1">
      65 - 75 characters per line
    </div>
    <div class="w-2/3 max-w-lg">
      <p class="text-xs text-slate-600 leading-relaxed">
        There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
      </p>
      <div class="h-px bg-slate-200 w-full mt-8"></div>
    </div>
  </div>

</div>
```

Going a bit wider than 75 characters per line can sometimes work too, but be aware that you’re entering risky territory — stick to the 45-75 range if you want to play it safe.

### Dealing with wider content

If you’re mixing paragraph text with images or other large components, you should still limit the paragraph width even if the overall content area needs to be wider to accommodate the other elements.

```html
<!-- Wide Container Problem -->
<div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm p-12 text-center">
  
  <h2 class="text-xl font-normal text-slate-900 mb-4">The one-size-fits-all platform</h2>
  
  <div class="relative">
    <!-- Unconstrained Text -->
    <p class="text-xs text-slate-600 mb-12 max-w-none">
      Need a simple website or an online store? Build a beautiful website without touching code. We’ll provide you with all of the tools and insights to grow your online business.
    </p>
    
    <!-- Width Indicator -->
    <div class="absolute top-0 left-0 h-full border-l border-red-300">
      <div class="absolute top-1/2 -left-2 w-2 h-px bg-red-300"></div>
    </div>
    <div class="absolute bottom-[-20px] left-0 text-[10px] font-mono text-slate-500">max-width: none;</div>
  </div>

  <div class="grid grid-cols-3 gap-8 text-left">
    <!-- Feature 1 -->
    <div>
      <div class="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center text-sky-500 mb-4">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
      </div>
      <h3 class="font-bold text-xs text-slate-900 mb-2">Beautiful templates</h3>
      <p class="text-[10px] text-slate-500 leading-relaxed">Who said you need to hire a professional designer to create a beautiful website?</p>
    </div>

    <!-- Feature 2 -->
    <div>
      <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-4">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
      </div>
      <h3 class="font-bold text-xs text-slate-900 mb-2">Sell online</h3>
      <p class="text-[10px] text-slate-500 leading-relaxed">Whether you're getting started or already established, our platform can help.</p>
    </div>

    <!-- Feature 3 -->
    <div>
      <div class="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-500 mb-4">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
      </div>
      <h3 class="font-bold text-xs text-slate-900 mb-2">Grow your Audience</h3>
      <p class="text-[10px] text-slate-500 leading-relaxed">Start a social media campaign or set up a newsletter to keep your customers engaged.</p>
    </div>
  </div>
</div>
```

