Similarly, you can make a button feel like it’s being pressed into the page when a user clicks it by switching to a smaller shadow, or perhaps removing the shadow altogether:

```html
<!-- Click Interaction Shadow -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2 relative">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Normal</div>
    <div class="bg-slate-100 h-32 flex items-center justify-center rounded-lg border border-slate-200">
      <div class="flex space-x-2">
        <input type="text" placeholder="Start something new" class="w-32 text-xs p-2 rounded border border-slate-300">
        <button class="bg-[#5c7cfa] text-white font-bold py-2 px-4 rounded text-xs shadow-md" style="box-shadow: 0 4px 6px hsla(0,0%,0%,.2);">Subscribe</button>
      </div>
    </div>
    <div class="absolute -bottom-8 right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: 0 4px 6px hsla(0,0%,.2);
    </div>
    <div class="absolute bottom-16 right-16">
      <div class="w-px h-12 bg-red-300"></div>
    </div>
  </div>

  <div class="w-1/2 relative">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">On Click</div>
    <div class="bg-slate-100 h-32 flex items-center justify-center rounded-lg border border-slate-200">
      <div class="flex space-x-2">
        <input type="text" placeholder="Start something new" class="w-32 text-xs p-2 rounded border border-slate-300">
        <button class="bg-[#4c6ef5] text-white font-bold py-2 px-4 rounded text-xs shadow-sm transform translate-y-px" style="box-shadow: 0 1px 3px hsla(0,0%,0%,.2);">Subscribe</button>
      </div>
    </div>
    <div class="absolute -bottom-8 right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: 0 1px 3px hsla(0,0%,.2);
    </div>
    <div class="absolute bottom-16 right-16">
      <div class="w-px h-12 bg-red-300"></div>
    </div>
  </div>

</div>
```

Using shadows in a meaningful way like this is a great way to hack the process of choosing what sort of shadow an element should have. Don’t think about the shadow itself, think about where you want the element to sit on the z-axis and assign a shadow accordingly.

