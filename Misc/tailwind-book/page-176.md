the button, usually using a top border or an inset box shadow with a slight vertical offset:

```html
<!-- Raised Button (Top Edge) -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Before</div>
    <div class="bg-slate-100 h-32 flex items-center justify-center rounded-lg border border-slate-200">
      <button class="bg-[#5c7cfa] text-white font-bold py-3 px-6 rounded text-sm">Create Account</button>
    </div>
  </div>

  <div class="w-1/2 relative">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">After</div>
    <div class="bg-slate-100 h-32 flex items-center justify-center rounded-lg border border-slate-200">
      <button class="bg-[#5c7cfa] text-white font-bold py-3 px-6 rounded text-sm" style="box-shadow: inset 0 1px 0 hsl(224, 84%, 74%);">Create Account</button>
    </div>
    
    <!-- Code Highlight -->
    <div class="absolute top-[60px] left-[-20px]">
      <div class="w-8 h-px bg-red-300"></div>
      <div class="w-px h-16 bg-red-300"></div>
    </div>
    <div class="absolute top-[130px] right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: inset 0 1px 0 hsl(224, 84%, 74%);
    </div>
  </div>

</div>
```

Choose the lighter color by hand instead of using a semi-transparent white for best results — simply overlaying white can suck the saturation out of the underlying color.

Next, you need to account for the fact that a raised element will block some of the light from reaching the area below the element.

Do this by adding a small dark box shadow with a slight vertical offset (*you only want the shadow to appear below the element*):

```html
<!-- Raised Button (Full Effect) -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Before</div>
    <div class="bg-slate-100 h-32 flex items-center justify-center rounded-lg border border-slate-200">
      <button class="bg-[#5c7cfa] text-white font-bold py-3 px-6 rounded text-sm" style="box-shadow: inset 0 1px 0 hsl(224, 84%, 74%);">Create Account</button>
    </div>
  </div>

  <div class="w-1/2 relative">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">After</div>
    <div class="bg-slate-100 h-32 flex items-center justify-center rounded-lg border border-slate-200">
      <button class="bg-[#5c7cfa] text-white font-bold py-3 px-6 rounded text-sm shadow-sm" style="box-shadow: inset 0 1px 0 hsl(224, 84%, 74%), 0 1px 3px hsla(0, 0%, 0%, .2);">Create Account</button>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[20px] left-8">
      <div class="w-8 h-px bg-red-300"></div>
      <div class="w-px h-8 bg-red-300"></div>
    </div>
    <div class="absolute bottom-[-20px] right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: 0 1px 3px hsla(0, 0%, 0%, .2);
    </div>
  </div>

</div>
```

Don’t get carried away with the blur radius, a couple of pixels is plenty. These

