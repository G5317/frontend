```html
<!-- Hue Rotation Contrast Example -->
<div class="space-y-12 max-w-2xl mx-auto p-12">
  
  <!-- Same Hue (Low Contrast / Close to White) -->
  <div class="bg-white border border-slate-200 shadow-sm p-8 flex items-center relative overflow-hidden">
    <div class="bg-[#3b3b6d] w-full p-8 rounded-lg relative">
      <div class="absolute top-8 right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-300 mr-2"></div>
        <div>
          <div class="text-[10px] font-bold text-slate-900">Background</div>
          <div class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">240</span>, 34%, 34%)</div>
        </div>
      </div>

      <h2 class="text-xl font-bold text-white mb-2">Here every step of the way</h2>
      <p class="text-sm text-[#d1d1e0] mb-6 leading-relaxed">
        Think of us as your very own help desk, with free, around-the-clock support. Contact us anytime – 24 hours a day, 7 days a week.
      </p>
      
      <div class="absolute top-[110px] right-[-140px] flex items-center">
        <div class="w-24 h-px bg-red-300 mr-2"></div>
        <div>
          <div class="text-[10px] font-bold text-slate-900">Text</div>
          <div class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">240</span>, 44%, 89%)</div>
          <div class="text-[10px] font-bold text-slate-900 mt-1">8.37:1 <span class="bg-green-100 text-green-800 px-1 rounded">AAA</span></div>
        </div>
      </div>

      <button class="bg-white text-[#3b3b6d] font-bold text-xs py-3 px-6 rounded-full shadow-sm uppercase tracking-wider">Reach out now</button>
    </div>
  </div>

  <p class="text-slate-600 leading-relaxed">
    You don’t want the primary text and the secondary text to look the same, so what else can you do?
    <br><br>
    Well since some colors are brighter than others, one way to increase the contrast without getting closer to white is to *rotate the hue* towards a brighter color, like cyan, magenta, or yellow.
  </p>

  <!-- Rotated Hue (Better Contrast & Color) -->
  <div class="bg-white border border-slate-200 shadow-sm p-8 flex items-center relative overflow-hidden">
    <div class="bg-[#3b3b6d] w-full p-8 rounded-lg relative">
      <div class="absolute top-8 right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-300 mr-2"></div>
        <div>
          <div class="text-[10px] font-bold text-slate-900">Background</div>
          <div class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">240</span>, 34%, 34%)</div>
        </div>
      </div>

      <h2 class="text-xl font-bold text-white mb-2">Here every step of the way</h2>
      <p class="text-sm text-[#b3e0ff] mb-6 leading-relaxed">
        Think of us as your very own help desk, with free, around-the-clock support. Contact us anytime – 24 hours a day, 7 days a week.
      </p>
      
      <div class="absolute top-[110px] right-[-140px] flex items-center">
        <div class="w-24 h-px bg-red-300 mr-2"></div>
        <div>
          <div class="text-[10px] font-bold text-slate-900">Text</div>
          <div class="text-[10px] font-mono text-slate-500">hsl(<span class="font-bold text-slate-900">188</span>, 100%, 85%)</div>
          <div class="text-[10px] font-bold text-slate-900 mt-1">8.71:1 <span class="bg-green-100 text-green-800 px-1 rounded">AAA</span></div>
        </div>
      </div>

      <button class="bg-white text-[#3b3b6d] font-bold text-xs py-3 px-6 rounded-full shadow-sm uppercase tracking-wider">Reach out now</button>
    </div>
  </div>

</div>
```

This can make it a lot easier to make the text accessible while still keeping it colorful.

