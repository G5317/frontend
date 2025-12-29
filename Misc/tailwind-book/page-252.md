really polished is to recreate that design from scratch, *without peeking at the developer tools*.

When you’re trying to figure out why your version looks different than the original, you’ll discover tricks like “reduce your line height for headings”, “add letter-spacing to uppercase text”, or “combine multiple shadows” all on your own.

```html
<!-- Deconstructing a Design -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative w-80">
    <!-- Card -->
    <div class="bg-white rounded-xl shadow-xl overflow-hidden relative z-10" style="box-shadow: 0 4px 6px hsla(0,0%,0%,.07), 0 5px 15px hsla(0,0%,0%,.1);">
      <div class="h-48 bg-slate-50 relative overflow-hidden flex items-center justify-center">
        <!-- Map Background (Simulated) -->
        <div class="absolute inset-0 opacity-50" style="background-image: url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Ccircle cx=\'2\' cy=\'2\' r=\'2\' fill=\'%233b82f6\'/%3E%3C/svg%3E')"></div>
        <div class="relative z-10 text-center px-6">
          <h2 class="text-xl font-bold text-slate-900 leading-tight mb-2">Powering businesses<br>all over the globe</h2>
        </div>
      </div>
      <div class="p-6 text-center">
        <p class="text-xs text-slate-500 leading-relaxed mb-6">
          With offices in 6 different countries, we're able to provide support 24 hours a day, 7 days a week.
        </p>
        <button class="text-xs font-bold text-[#3b82f6] uppercase tracking-widest hover:underline">Create Account</button>
      </div>
    </div>

    <!-- Callouts -->
    <div class="absolute top-[60px] right-0 transform translate-x-full pl-8 flex items-center w-64">
      <div class="w-16 h-px bg-red-300 mr-2"></div>
      <div class="text-[10px] font-mono text-slate-500">
        Reduced line height for headings<br>
        line-height: 1.2;
      </div>
    </div>

    <div class="absolute top-[100px] right-0 transform translate-x-full pl-8 flex items-center w-64">
      <div class="w-8 h-px bg-red-300 mr-2"></div>
      <div class="text-[10px] font-mono text-slate-500">
        Cropped image<br>
        overflow: hidden;
      </div>
    </div>

    <div class="absolute bottom-[140px] right-0 transform translate-x-full pl-8 flex items-center w-64">
      <div class="w-12 h-px bg-red-300 mr-2"></div>
      <div class="text-[10px] font-mono text-slate-500">
        Multiple shadows<br>
        box-shadow:<br>
        0 4px 6px hsla(0,0%,.7)<br>
        0 5px 15px hsla(0,0%,.1);
      </div>
    </div>

    <div class="absolute bottom-[28px] right-0 transform translate-x-full pl-8 flex items-center w-64">
      <div class="w-24 h-px bg-red-300 mr-2"></div>
      <div class="text-[10px] font-mono text-slate-500">
        Letter spacing on uppercase text<br>
        letter-spacing: 0.8rem;
      </div>
    </div>
  </div>
</div>
```

By continually studying the work that inspires you with a careful eye, you’ll be picking up design tricks for years to come.

— Adam Wathan & Steve Schoger



