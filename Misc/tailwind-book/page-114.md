# Keep your line length in check

When styling paragraphs, it’s easy to make the mistake of fitting the text to your layout instead of trying to create the best reading experience.

Usually this means lines that are too long, making text harder to read.

```html
<!-- Line Length Too Long -->
<div class="max-w-3xl mx-auto bg-white border border-slate-200 shadow-sm p-8 relative">
  <!-- Measurement Overlay -->
  <div class="flex items-center justify-center mb-6 text-xs font-bold text-slate-900 relative">
    <div class="h-px bg-red-300 w-full absolute top-1/2 left-0 -z-10"></div>
    <div class="bg-white px-2 relative z-10">~120 characters per line</div>
    <div class="absolute left-0 top-0 h-3 w-px bg-red-300"></div>
    <div class="absolute right-0 top-0 h-3 w-px bg-red-300"></div>
  </div>

  <p class="text-xs text-slate-600 leading-relaxed text-justify">
    Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; and especially whenever my hypos get such an upper hand of me, that it requires a strong moral principle to prevent me from deliberately stepping into the street, and methodically knocking people’s hats off—then, I account it high time to get to sea as soon as I can. This is my substitute for pistol and ball. With a philosophical flourish Cato throws himself upon his sword; I quietly take to the
  </p>
  
  <div class="absolute top-6 left-6">
    <div class="w-6 h-6 bg-red-200 rounded-full flex items-center justify-center text-red-500">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </div>
  </div>
</div>
```

For the best reading experience, make your paragraphs wide enough to fit between 45 and 75 characters per line. The easiest way to do this on the web is using *em* units, which are relative to the current font size. A width of 20-35em will get you in the right ballpark.

```html
<!-- Optimal Line Length -->
<div class="flex max-w-4xl mx-auto mt-12 items-start">
  <div class="w-1/3 pr-8 text-sm font-medium text-slate-900 pt-1">
    45 - 55 characters per line
  </div>
  <div class="w-2/3 max-w-sm">
    <p class="text-xs text-slate-600 leading-relaxed">
      There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.
    </p>
    <div class="h-px bg-slate-200 w-full mt-8"></div>
  </div>
</div>
```

