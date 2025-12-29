On Google Fonts specifically, that cuts out 85% of the available options, leaving you with less than 50 sans-serifs to choose from.

### Optimize for legibility

When someone designs a font family, they are usually designing it for a specific purpose. Fonts meant for headlines usually have tighter letter-spacing and shorter lowercase letters (*a shorter x-height*), while fonts meant for smaller sizes have wider letter-spacing and taller lowercase letters.

```html
<!-- Font Anatomy Comparison -->
<div class="flex flex-col space-y-12 items-center p-12 bg-white">
  
  <div class="relative">
    <div class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Futura PT</div>
    
    <div class="relative">
      <!-- Guides -->
      <div class="absolute top-[28px] w-full h-px bg-red-300"></div>
      <div class="absolute bottom-[14px] w-full h-px bg-red-300"></div>
      <div class="absolute right-0 top-[28px] transform translate-x-full pl-2 text-[10px] text-slate-500 font-medium whitespace-nowrap">Shorter x-height</div>
      
      <div class="text-6xl text-slate-900 leading-none font-futura tracking-tight" style="font-family: 'Futura', sans-serif;">Hello World</div>
      
      <!-- Letter Spacing Indicator -->
      <div class="absolute bottom-0 left-[24px] h-4 w-px bg-red-300"></div>
      <div class="absolute bottom-0 left-[24px] transform translate-y-full pt-1 text-[10px] text-slate-500 font-medium whitespace-nowrap">Tighter letter-spacing</div>
    </div>
  </div>

  <div class="relative">
    <div class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Proxima Nova</div>
    
    <div class="relative">
      <!-- Guides -->
      <div class="absolute top-[22px] w-full h-px bg-red-300"></div>
      <div class="absolute bottom-[14px] w-full h-px bg-red-300"></div>
      <div class="absolute right-0 top-[22px] transform translate-x-full pl-2 text-[10px] text-slate-500 font-medium whitespace-nowrap">Taller x-height</div>
      
      <div class="text-6xl text-slate-900 leading-none font-sans tracking-normal">Hello World</div>
      
      <!-- Letter Spacing Indicator -->
      <div class="absolute bottom-0 left-[28px] h-4 w-px bg-red-300"></div>
      <div class="absolute bottom-0 left-[28px] transform translate-y-full pt-1 text-[10px] text-slate-500 font-medium whitespace-nowrap">Wider letter-spacing</div>
    </div>
  </div>

</div>
```

Keep this in mind and avoid using condensed typefaces with short x-heights for your main UI text.

### Trust the wisdom of the crowd

If a font is popular, it’s probably a good font. Most font directories will let you sort by popularity, so this can be a great way to limit your choices.

This is especially useful when you’re trying to pick out something other than a neutral UI typeface. Picking a nice serif with some personality for example can be tough.

