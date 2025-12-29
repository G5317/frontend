There’s no real scientific way to do this, but for primary and accent colors, a good rule of thumb is to pick a shade that would work well as a button background.

```html
<!-- Button Shade Comparison -->
<div class="flex justify-center space-x-12 p-12 bg-white">
  
  <div class="flex flex-col items-center">
    <div class="relative mb-4">
      <button class="bg-[#2a3b8f] text-white font-bold py-3 px-6 rounded shadow-sm text-sm uppercase tracking-wider">Get Started</button>
      <div class="absolute -top-3 -right-3 w-6 h-6 bg-red-200 rounded-full flex items-center justify-center">
        <svg class="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </div>
    </div>
  </div>

  <div class="flex flex-col items-center">
    <div class="relative mb-4">
      <button class="bg-[#5c7cfa] text-white font-bold py-3 px-6 rounded shadow-sm text-sm uppercase tracking-wider">Get Started</button>
      <div class="absolute -top-3 -right-3 w-6 h-6 bg-green-200 rounded-full flex items-center justify-center">
        <svg class="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
      </div>
    </div>
  </div>

  <div class="flex flex-col items-center">
    <div class="relative mb-4">
      <button class="bg-[#849bf9] text-white font-bold py-3 px-6 rounded shadow-sm text-sm uppercase tracking-wider">Get Started</button>
      <div class="absolute -top-3 -right-3 w-6 h-6 bg-red-200 rounded-full flex items-center justify-center">
        <svg class="w-3 h-3 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </div>
    </div>
  </div>

</div>
```

It’s important to note that there are no real rules here like “start at 50% lightness” or anything — every color behaves a bit differently, so you’ll have to rely on your eyes for this one.

### Finding the edges

Next, pick your darkest shade and your lightest shade. There’s no real science to this either, but it helps to think about where they will be used and choose them using that context.

The darkest shade of a color is usually reserved for text, while the lightest shade might be used to tint the background of an element.

A simple alert component is a good example that combines both of these use cases, so it can be a great place to pick these colors.

```html
<!-- Alert Component Colors -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative">
    
    <div class="bg-[#eff6ff] border border-[#bfdbfe] rounded-lg p-4 max-w-md">
      <h3 class="text-sm font-bold text-[#1e3a8a] mb-1">Our privacy policy has changed</h3>
      <p class="text-xs text-[#1e40af]">Make sure you know how these changes affect you.</p>
    </div>

    <!-- Dark Shade Indicator -->
    <div class="absolute -top-8 left-8 flex flex-col items-center">
      <div class="w-8 h-8 bg-[#1e3a8a] rounded shadow-sm mb-2 border border-white ring-1 ring-slate-200"></div>
      <div class="h-8 w-px bg-red-300"></div>
      <div class="w-1 h-1 rounded-full bg-red-300 -mt-1"></div>
    </div>

    <!-- Light Shade Indicator -->
    <div class="absolute -top-8 right-8 flex flex-col items-center">
      <div class="w-8 h-8 bg-[#eff6ff] rounded shadow-sm mb-2 border border-white ring-1 ring-slate-200"></div>
      <div class="h-8 w-px bg-red-300"></div>
      <div class="w-1 h-1 rounded-full bg-red-300 -mt-1"></div>
    </div>

  </div>
</div>
```

