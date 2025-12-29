# Line-height is proportional

You might have heard the advice that a line-height of about 1.5 is a good starting point from a readability perspective.

```html
<!-- Line Height Diagram -->
<div class="max-w-2xl mx-auto p-12 border border-slate-200 bg-white shadow-sm flex items-center justify-center relative">
  <div class="relative">
    <p class="text-xs text-slate-600 leading-relaxed text-justify max-w-sm">
      mael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; and especially whenever my hypos get such an upper hand of me, that it requires a strong moral principle to prevent me from deliberately stepping into the street, and methodically knocking people’s hats off—then, I account it high time to get to sea as soon as I can. This is my substitute for pistol and ball. With a philosophical flourish Cato throws himself upon his sword; I quietly take to the thing surprising in this. If they but knew it, almost all men in their degree, some time or other, cherish very nearly the same feelings towards the ocean with me.
    </p>
    
    <!-- Magnifying Glass Simulation -->
    <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full shadow-2xl border-4 border-white flex items-center justify-center overflow-hidden">
      <div class="relative w-full h-full flex items-center justify-center">
        <div class="text-4xl text-slate-900 leading-normal font-serif">
          and of<br>stepping<br>high
        </div>
        
        <!-- Measurement Lines -->
        <div class="absolute top-[35%] right-4 h-[30%] border-r border-red-500 w-4 flex items-center justify-center">
          <div class="absolute right-0 top-0 h-px w-2 bg-red-500"></div>
          <div class="absolute right-0 bottom-0 h-px w-2 bg-red-500"></div>
          <span class="text-[10px] font-bold text-slate-900 mr-2 bg-white px-1">24px (1.5)</span>
        </div>
        
        <div class="absolute top-[42%] left-[60%] h-[16px] border-l border-red-500 w-4 flex items-center justify-center">
           <div class="absolute left-0 top-0 h-px w-2 bg-red-500"></div>
           <div class="absolute left-0 bottom-0 h-px w-2 bg-red-500"></div>
           <span class="text-[10px] font-bold text-slate-900 ml-2 bg-white px-1">16px</span>
        </div>
      </div>
    </div>
  </div>
</div>
```

While that’s not necessarily *untrue*, choosing the right line-height for your text is a bit more complicated than just using the same value across the board in all situations.

### Accounting for line length

The reason we add space between lines of text is to make it easy for the reader to find the next line when the text wraps. Have you ever accidentally read the same line of text twice, or accidentally skipped a line? The line-height was probably too short.

