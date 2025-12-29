When lines of text are spaced too tightly, it’s easy to finish reading a line of text at the right edge of a page then jump your eyes all the way back to the left edge only to be unsure which line is next.

```html
<!-- Tight Line Height Example -->
<div class="max-w-3xl mx-auto bg-white border border-slate-200 shadow-sm p-12 relative overflow-hidden">
  <div class="max-w-2xl relative">
    <!-- Question Mark Icon -->
    <div class="absolute top-12 -left-12 w-8 h-8 bg-sky-200 rounded-full flex items-center justify-center text-sky-600 font-bold">?</div>
    
    <!-- Text with tight leading -->
    <p class="text-sm text-slate-600 leading-tight text-justify">
      Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; and especially whenever my hypos get such an upper hand of me, that it requires a strong moral principle to prevent me from deliberately stepping
    </p>

    <!-- Reading Path Arrow (Simulated) -->
    <div class="absolute inset-0 pointer-events-none">
      <svg class="w-full h-full text-red-400 opacity-70" fill="none" stroke="currentColor" stroke-width="1">
        <!-- (Abstract path simulating eye movement confusion) -->
        <path d="M600 20 C 620 20, 620 35, 600 35 L 20 35 C 0 35, 0 50, 20 50 L 600 50 C 620 50, 620 65, 600 65 L 20 65" stroke-dasharray="4 2"></path>
      </svg>
    </div>
  </div>
</div>
```

This problem is magnified when lines of text are long. The further your eyes have to jump horizontally to read the next line, the easier it is to lose your place.

That means that your line-height and paragraph width should be proportional — narrow content can use a shorter line-height like 1.5, but wide content might need a line-height as tall as 2.

```html
<!-- Proportional Line Height Example -->
<div class="max-w-3xl mx-auto bg-white border border-slate-200 shadow-sm p-12 space-y-12">
  
  <!-- Narrow / Short Line Height -->
  <div class="max-w-sm relative">
    <p class="text-xs text-slate-500 leading-relaxed">
      There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter
    </p>
    <!-- Measurement -->
    <div class="absolute top-4 right-0 transform translate-x-full pl-2 flex items-center h-4 border-l border-red-300">
      <div class="h-px w-4 bg-red-300"></div>
      <span class="text-[10px] font-bold text-slate-900 ml-1">1.5</span>
    </div>
  </div>

  <!-- Wide / Tall Line Height -->
  <div class="w-full relative">
    <p class="text-xs text-slate-500 leading-loose">
      There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
    </p>
    <!-- Measurement -->
    <div class="absolute top-6 right-0 transform translate-x-full pl-2 flex items-center h-6 border-l border-red-300">
      <div class="h-px w-4 bg-red-300"></div>
      <span class="text-[10px] font-bold text-slate-900 ml-1">2</span>
    </div>
  </div>

</div>
```

