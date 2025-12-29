Start with a color that matches the hue of your base color, and adjust the saturation and lightness until you’re satisfied.

### Filling in the gaps

Once you’ve got your base, darkest, and lightest shades, you just need to fill in the gaps in between them.

For most projects, you’ll need at least 5 shades per color, and probably closer to 10 if you don’t want to feel too constrained.

Nine is a great number because it’s easy to divide and makes filling in the gaps a little more straightforward. Let’s call our darkest shade *900*, our base shade *500*, and our lightest shade *100*.

```html
<!-- Shade Scale: Base, Light, Dark -->
<div class="flex justify-center space-x-4 p-8 bg-white">
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#1e3a8a]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">900</span>
  </div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#3b82f6]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">500</span>
  </div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#dbeafe]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">100</span>
  </div>
</div>
```

Start by picking shades *700* and *300*, the ones right in the middle of the gaps. You want these shades to feel like the perfect compromise between the shades on either side.

```html
<!-- Shade Scale: Intermediates -->
<div class="flex justify-center space-x-4 p-8 bg-white">
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#1e3a8a]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">900</span>
  </div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#1d4ed8]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">700</span>
  </div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#3b82f6]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">500</span>
  </div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#93c5fd]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">300</span>
  </div>
  <div class="w-12 h-12 rounded bg-slate-100 border border-slate-200 opacity-50"></div>
  <div class="flex flex-col items-center">
    <div class="w-12 h-12 rounded bg-[#dbeafe]"></div>
    <span class="text-xs text-slate-500 mt-2 font-bold">100</span>
  </div>
</div>
```

This creates four more holes in the scale (*800, 600, 400, and 200*), which you can fill using the same approach.

```html
<!-- Shade Scale: Full -->
<div class="flex justify-center space-x-2 p-8 bg-white">
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#1e3a8a]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">900</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#1e40af]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">800</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#1d4ed8]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">700</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#2563eb]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">600</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#3b82f6]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">500</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#60a5fa]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">400</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#93c5fd]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">300</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#bfdbfe]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">200</span>
  </div>
  <div class="flex flex-col items-center">
    <div class="w-10 h-10 rounded bg-[#dbeafe]"></div>
    <span class="text-[10px] text-slate-500 mt-2 font-bold">100</span>
  </div>
</div>
```

