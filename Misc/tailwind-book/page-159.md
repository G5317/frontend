### Color temperature

If you’ve ever purchased light bulbs before, you’ve had to make the decision between “warm white” bulbs that give off a yellow-ish light, and “cool white” bulbs that give off a blue-ish light.

Saturating greys in a user interface works in a similar same way.

If you want your greys to feel cool, saturate them with a bit of blue:

```html
<!-- Cool Grey Comparison -->
<div class="flex justify-center space-x-12 p-12 bg-white">
  
  <div class="flex flex-col items-center">
    <div class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">Neutral Greys</div>
    <div class="flex space-x-4">
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#4a4a4a] mb-2"></div>
        <div class="text-[10px] text-slate-500">H --</div>
        <div class="text-[10px] text-slate-500">S 0%</div>
        <div class="text-[10px] text-slate-900 font-bold">L 28%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#6e6e6e] mb-2"></div>
        <div class="text-[10px] text-slate-500">H --</div>
        <div class="text-[10px] text-slate-500">S 0%</div>
        <div class="text-[10px] text-slate-900 font-bold">L 43%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#949494] mb-2"></div>
        <div class="text-[10px] text-slate-500">H --</div>
        <div class="text-[10px] text-slate-500">S 0%</div>
        <div class="text-[10px] text-slate-900 font-bold">L 58%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#c2c2c2] mb-2"></div>
        <div class="text-[10px] text-slate-500">H --</div>
        <div class="text-[10px] text-slate-500">S 0%</div>
        <div class="text-[10px] text-slate-900 font-bold">L 76%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#e0e0e0] mb-2"></div>
        <div class="text-[10px] text-slate-500">H --</div>
        <div class="text-[10px] text-slate-500">S 0%</div>
        <div class="text-[10px] text-slate-900 font-bold">L 88%</div>
      </div>
    </div>
  </div>

  <div class="flex flex-col items-center">
    <div class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">Cool Greys</div>
    <div class="flex space-x-4">
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#3d4852] mb-2"></div>
        <div class="text-[10px] text-slate-500">H 209</div>
        <div class="text-[10px] text-slate-900 font-bold">S 15%</div>
        <div class="text-[10px] text-slate-500">L 28%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#606f7b] mb-2"></div>
        <div class="text-[10px] text-slate-500">H 207</div>
        <div class="text-[10px] text-slate-900 font-bold">S 12%</div>
        <div class="text-[10px] text-slate-500">L 43%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#8795a1] mb-2"></div>
        <div class="text-[10px] text-slate-500">H 208</div>
        <div class="text-[10px] text-slate-900 font-bold">S 12%</div>
        <div class="text-[10px] text-slate-500">L 58%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#b8c2cc] mb-2"></div>
        <div class="text-[10px] text-slate-500">H 210</div>
        <div class="text-[10px] text-slate-900 font-bold">S 16%</div>
        <div class="text-[10px] text-slate-500">L 76%</div>
      </div>
      <div class="flex flex-col items-center">
        <div class="w-12 h-12 rounded bg-[#dae1e7] mb-2"></div>
        <div class="text-[10px] text-slate-500">H 208</div>
        <div class="text-[10px] text-slate-900 font-bold">S 21%</div>
        <div class="text-[10px] text-slate-500">L 88%</div>
      </div>
    </div>
  </div>

</div>
```

To give your greys a warmer feel, saturate them with a bit of yellow or orange:

```html
<!-- Warm Grey Palette -->
<div class="flex flex-col items-center p-12 bg-white">
  <div class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-6">Warm Greys</div>
  <div class="flex space-x-4">
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 rounded bg-[#524e3d] mb-2"></div>
      <div class="text-[10px] text-slate-500">H 41%</div>
      <div class="text-[10px] text-slate-900 font-bold">S 15%</div>
      <div class="text-[10px] text-slate-500">L 28%</div>
    </div>
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 rounded bg-[#7b7560] mb-2"></div>
      <div class="text-[10px] text-slate-500">H 40</div>
      <div class="text-[10px] text-slate-900 font-bold">S 12%</div>
      <div class="text-[10px] text-slate-500">L 43%</div>
    </div>
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 rounded bg-[#a19c87] mb-2"></div>
      <div class="text-[10px] text-slate-500">H 39</div>
      <div class="text-[10px] text-slate-900 font-bold">S 12%</div>
      <div class="text-[10px] text-slate-500">L 58%</div>
    </div>
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 rounded bg-[#ccc7b8] mb-2"></div>
      <div class="text-[10px] text-slate-500">H 39</div>
      <div class="text-[10px] text-slate-900 font-bold">S 16%</div>
      <div class="text-[10px] text-slate-500">L 76%</div>
    </div>
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 rounded bg-[#e7e4da] mb-2"></div>
      <div class="text-[10px] text-slate-500">H 39</div>
      <div class="text-[10px] text-slate-900 font-bold">S 21%</div>
      <div class="text-[10px] text-slate-500">L 88%</div>
    </div>
  </div>
</div>
```

