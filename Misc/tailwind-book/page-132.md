# Use letter-spacing effectively

When styling text, a lot of effort is put into getting the weight, color, and line-height just right, but it’s easy to forget that letter-spacing can be tweaked, too.

```html
<!-- Letter Spacing Comparison -->
<div class="space-y-12 max-w-4xl mx-auto">
  
  <div class="flex items-start border-b border-slate-100 pb-12">
    <div class="w-1/3 pr-8">
      <h3 class="text-sm font-bold text-slate-900 mb-1">Tight letter-spacing</h3>
      <code class="text-xs text-slate-500 font-mono">letter-spacing: -0.05em;</code>
    </div>
    <div class="w-2/3 max-w-md">
      <p class="text-xs text-slate-600 leading-relaxed tracking-tighter">
        There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
      </p>
    </div>
  </div>

  <div class="flex items-start border-b border-slate-100 pb-12">
    <div class="w-1/3 pr-8">
      <h3 class="text-sm font-bold text-slate-900 mb-1">Normal letter-spacing</h3>
      <code class="text-xs text-slate-500 font-mono">letter-spacing: 0;</code>
    </div>
    <div class="w-2/3 max-w-md">
      <p class="text-xs text-slate-600 leading-relaxed">
        There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
      </p>
    </div>
  </div>

  <div class="flex items-start">
    <div class="w-1/3 pr-8">
      <h3 class="text-sm font-bold text-slate-900 mb-1">Wide letter-spacing</h3>
      <code class="text-xs text-slate-500 font-mono">letter-spacing: 0.05em;</code>
    </div>
    <div class="w-2/3 max-w-md">
      <p class="text-xs text-slate-600 leading-relaxed tracking-wider">
        There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
      </p>
    </div>
  </div>

</div>
```

As a general rule, you should trust the typeface designer and leave letter-spacing alone. That said, there are a couple of common situations where adjusting it can improve your designs.

