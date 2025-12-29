It’s subtle but little details like this add up, especially when a color is being applied to a large section of a UI.

But what if your *base* color is already heavily saturated? How do you increase the saturation if it’s already at 100%?

### Use perceived brightness to your advantage

Which of these two colors do you think is lighter?

```html
<!-- Perceived Brightness Demo -->
<div class="flex justify-center space-x-12 p-12 bg-white">
  <div class="w-24 h-24 rounded bg-[#ffff00]"></div>
  <div class="w-24 h-24 rounded bg-[#0000ff]"></div>
</div>
```

The yellow, right? Well it turns out both colors actually have the exact same “lightness” in terms of HSL:

```html
<!-- Perceived Brightness with Labels -->
<div class="flex justify-center space-x-12 p-12 bg-white">
  <div class="flex items-center space-x-4">
    <div class="w-24 h-24 rounded bg-[#ffff00]"></div>
    <div class="text-xs">
      <div class="text-slate-500">H 60</div>
      <div class="text-slate-500">S 100%</div>
      <div class="font-bold text-slate-900">L 50%</div>
    </div>
  </div>

  <div class="flex items-center space-x-4">
    <div class="w-24 h-24 rounded bg-[#0000ff]"></div>
    <div class="text-xs">
      <div class="text-slate-500">H 240</div>
      <div class="text-slate-500">S 100%</div>
      <div class="font-bold text-slate-900">L 50%</div>
    </div>
  </div>
</div>
```

So why do we see the yellow as lighter? Well it turns out that every hue has an inherent *perceived* brightness due to how the human eye perceives color.

You can calculate the perceived brightness of a color by plugging its RGB components into this formula:

$$ \sqrt{0.299r^2 + 0.587g^2 + 0.114b^2} $$

