### Add a simple shape or illustration

Instead of decorating an entire background, you can also try including an individual graphic or two in specific positions.

Simple geometric shapes work well for this:

```html
<!-- Geometric Shape Decoration -->
<div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm p-12 overflow-hidden">
  <div class="flex relative">
    <!-- Content -->
    <div class="w-2/3 pr-12 relative z-10">
      <h1 class="text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">Choosing the Perfect<br>Tech Stack</h1>
      <p class="text-sm text-slate-600 leading-relaxed mb-4">
        Nothing quite compares to greenfield software development. The canvas is blank and you finally have the opportunity to do it “The Right Way” from the ground up. If you’ve been building web apps for a while, you’ve undoubtedly found yourself working with technologies that you’d never use again, given the luxury of a blank canvas. And if you follow the open source world, there’s probably a brand-spanking-new boutique framework you’ve been itching to take for a spin.
      </p>
    </div>

    <!-- Decorative Dots -->
    <div class="absolute right-0 top-0 w-48 h-48 pointer-events-none">
      <div class="grid grid-cols-12 gap-2 opacity-30">
        <!-- Manually creating a dot pattern corner -->
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-12"></div>
        
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-11"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-12"></div>

        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-10"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-11"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-12"></div>

        <!-- ... (more dots simulated for triangle shape) ... -->
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-1"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-2"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-3"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-4"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-5"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-6"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-7"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-8"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-9"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-10"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-11"></div>
        <div class="w-1 h-1 bg-blue-500 rounded-full col-start-12"></div>
      </div>
    </div>
  </div>
</div>
```

...as do small chunks of a repeatable pattern:

```html
<!-- Pattern Chunk Decoration -->
<div class="max-w-4xl mx-auto bg-slate-100 border border-slate-200 shadow-sm p-12 overflow-hidden relative">
  <!-- Pattern Background Chunk -->
  <div class="absolute top-0 left-0 w-64 h-32 opacity-10" style="background-image: url('data:image/svg+xml,%3Csvg width=\'20\' height=\'12\' viewBox=\'0 0 20 12\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M6 12c0-.622-.095-1.221-.276-1.777L10 2.518l4.276 7.705C14.095 10.779 14 11.378 14 12h2c0-1.414.219-2.754.632-4L10 0 3.368 8C3.781 9.246 4 10.586 4 12h2z\' fill=\'%23000000\' fill-opacity=\'0.4\' fill-rule=\'evenodd\'/%3E%3C/svg%3E');"></div>

  <div class="relative z-10 text-center mb-12">
    <h2 class="text-3xl font-bold text-slate-900 mb-4">Simple Pricing</h2>
    <p class="text-slate-600 max-w-md mx-auto leading-relaxed">
      Our plans are designed to save you thousands of dollars compared to a traditional mutual fund.
    </p>
  </div>

  <div class="bg-white rounded-lg shadow-lg max-w-2xl mx-auto overflow-hidden">
    <div class="p-8 flex text-center divide-x divide-slate-100">
      <div class="flex-1 px-4">
        <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Account Balance</div>
        <div class="text-3xl font-bold text-slate-900">$65,000</div>
      </div>
      <div class="flex-1 px-4">
        <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">25 Year Savings</div>
        <div class="text-3xl font-bold text-slate-900">$25,000</div>
      </div>
      <div class="flex-1 px-4">
        <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Our Fee</div>
        <div class="text-3xl font-bold text-slate-900">0.4%</div>
      </div>
    </div>
    
    <!-- Slider -->
    <div class="bg-white px-8 pb-8">
      <div class="relative h-2 bg-slate-200 rounded-full">
        <div class="absolute left-0 top-0 h-full w-1/2 bg-[#4ade80] rounded-full"></div>
        <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md border border-slate-200 flex items-center justify-center cursor-pointer">
          <svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7m8 14l-7-7 7-7"></path></svg>
        </div>
      </div>
      <div class="flex justify-between mt-4 text-xs font-bold text-slate-700">
        <span>Starter Plan</span>
        <span>Advanced Plan</span>
      </div>
    </div>
  </div>
</div>
```

