So if you’re going to use this two-shadow technique in your own projects, make sure you make that shadow more subtle for shadows that represent a higher elevation.

```html
<!-- Elevation Shadow System -->
<div class="flex justify-center space-x-4 p-12 bg-white relative">
  
  <div class="w-24 h-24 bg-white rounded-lg flex items-center justify-center relative z-10" style="box-shadow: 0 1px 3px hsla(0,0%,0%,.12), 0 1px 2px hsla(0,0%,0%,.24);">
    <div class="absolute -top-8 text-[10px] font-mono text-slate-500 text-center w-40">
      0 1px 3px hsla(0,0%,.12);<br>
      0 1px 2px hsla(0,0%,.24);
    </div>
    <div class="absolute -top-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg flex items-center justify-center relative z-20" style="box-shadow: 0 3px 6px hsla(0,0%,0%,.15), 0 2px 4px hsla(0,0%,0%,.12);">
    <div class="absolute -bottom-8 text-[10px] font-mono text-slate-500 text-center w-40">
      0 3px 6px hsla(0,0%,.15);<br>
      0 2px 4px hsla(0,0%,.12);
    </div>
    <div class="absolute -bottom-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg flex items-center justify-center relative z-30" style="box-shadow: 0 10px 20px hsla(0,0%,0%,.15), 0 3px 6px hsla(0,0%,0%,.10);">
    <div class="absolute -top-8 text-[10px] font-mono text-slate-500 text-center w-40">
      0 10px 20px hsla(0,0%,.15);<br>
      0 3px 6px hsla(0,0%,.10);
    </div>
    <div class="absolute -top-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg flex items-center justify-center relative z-40" style="box-shadow: 0 15px 25px hsla(0,0%,0%,.15), 0 5px 10px hsla(0,0%,0%,.05);">
    <div class="absolute -bottom-8 text-[10px] font-mono text-slate-500 text-center w-40">
      0 15px 25px hsla(0,0%,.15);<br>
      0 5px 10px hsla(0,0%,.05);
    </div>
    <div class="absolute -bottom-2 w-px h-6 bg-red-300"></div>
  </div>

  <div class="w-24 h-24 bg-white rounded-lg flex items-center justify-center relative z-50" style="box-shadow: 0 20px 40px hsla(0,0%,0%,.2);">
    <div class="absolute -top-8 text-[10px] font-mono text-slate-500 text-center w-40">
      0 20px 40px hsla(0,0%,.2);
    </div>
    <div class="absolute -top-2 w-px h-6 bg-red-300"></div>
  </div>

</div>
```

It should be quite distinct for your lowest elevation, and almost (*or completely*) invisible at your highest elevation.

