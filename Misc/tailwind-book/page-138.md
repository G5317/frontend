# Ditch hex for HSL

Hex and RGB are the most common formats for representing color on the web, but they’re not the most useful.

Using hex or RGB, colors that have a lot in common visually look nothing alike in code.

```html
<!-- Hex Color Example -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12">
  <div class="bg-white rounded-lg shadow-md p-8 flex items-center justify-between">
    <div class="space-y-4">
      <h3 class="font-bold text-slate-900 text-sm">Tasks</h3>
      <div class="space-y-2 text-xs text-slate-600">
        <div class="flex items-center">
          <div class="w-3 h-3 rounded-full bg-[#03369E] mr-2"></div>
          <span>Completed <strong>(35%)</strong></span>
        </div>
        <div class="flex items-center">
          <div class="w-3 h-3 rounded-full bg-[#507DD7] mr-2"></div>
          <span>Assigned <strong>(40%)</strong></span>
        </div>
        <div class="flex items-center">
          <div class="w-3 h-3 rounded-full bg-[#9FB9ED] mr-2"></div>
          <span>Due <strong>(25%)</strong></span>
        </div>
      </div>
    </div>

    <div class="relative w-32 h-32 flex items-center justify-center">
      <!-- Simulated Donut Chart -->
      <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
        <circle cx="50" cy="50" r="40" stroke="#9FB9ED" stroke-width="20" fill="none" />
        <circle cx="50" cy="50" r="40" stroke="#507DD7" stroke-width="20" fill="none" stroke-dasharray="125 251" />
        <circle cx="50" cy="50" r="40" stroke="#03369E" stroke-width="20" fill="none" stroke-dasharray="110 251" />
      </svg>
      
      <!-- Hex Labels -->
      <div class="absolute top-[10px] right-[-100px] flex items-center">
        <div class="w-16 h-px bg-red-400 mr-2"></div>
        <span class="text-[10px] font-mono text-slate-600">#03369E</span>
      </div>
      <div class="absolute top-[50px] right-[-100px] flex items-center">
        <div class="w-16 h-px bg-red-400 mr-2"></div>
        <span class="text-[10px] font-mono text-slate-600">#507DD7</span>
      </div>
      <div class="absolute top-[90px] right-[-100px] flex items-center">
        <div class="w-16 h-px bg-red-400 mr-2"></div>
        <span class="text-[10px] font-mono text-slate-600">#9FB9ED</span>
      </div>
    </div>
  </div>
</div>
```

HSL fixes this by representing colors using attributes the human-eye intuitively perceives: *hue, saturation*, and *lightness*.

**Hue** is a color’s position on the color wheel — it’s the attribute of a color that lets us identify two colors as “blue” even if they aren’t identical.

```html
<!-- HSL Color Example -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 mt-12">
  <div class="bg-white rounded-lg shadow-md p-8 flex items-center justify-between">
    <!-- (Same content as above) -->
    <div class="space-y-4">
      <h3 class="font-bold text-slate-900 text-sm">Tasks</h3>
      <div class="space-y-2 text-xs text-slate-600">
        <div class="flex items-center">
          <div class="w-3 h-3 rounded-full bg-[#03369E] mr-2"></div>
          <span>Completed <strong>(35%)</strong></span>
        </div>
        <div class="flex items-center">
          <div class="w-3 h-3 rounded-full bg-[#507DD7] mr-2"></div>
          <span>Assigned <strong>(40%)</strong></span>
        </div>
        <div class="flex items-center">
          <div class="w-3 h-3 rounded-full bg-[#9FB9ED] mr-2"></div>
          <span>Due <strong>(25%)</strong></span>
        </div>
      </div>
    </div>

    <div class="relative w-32 h-32 flex items-center justify-center">
      <svg viewBox="0 0 100 100" class="w-full h-full transform -rotate-90">
        <circle cx="50" cy="50" r="40" stroke="#9FB9ED" stroke-width="20" fill="none" />
        <circle cx="50" cy="50" r="40" stroke="#507DD7" stroke-width="20" fill="none" stroke-dasharray="125 251" />
        <circle cx="50" cy="50" r="40" stroke="#03369E" stroke-width="20" fill="none" stroke-dasharray="110 251" />
      </svg>
      
      <!-- HSL Labels -->
      <div class="absolute top-[10px] right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-400 mr-2"></div>
        <span class="text-[10px] font-mono text-slate-600">hsl(<span class="font-bold text-slate-900">220</span>, 95%, 34%)</span>
      </div>
      <div class="absolute top-[50px] right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-400 mr-2"></div>
        <span class="text-[10px] font-mono text-slate-600">hsl(<span class="font-bold text-slate-900">220</span>, 65%, 61%)</span>
      </div>
      <div class="absolute top-[90px] right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-400 mr-2"></div>
        <span class="text-[10px] font-mono text-slate-600">hsl(<span class="font-bold text-slate-900">220</span>, 69%, 80%)</span>
      </div>
    </div>
  </div>
</div>
```

