sorts of shadows should have pretty sharp edges — take a look at the shadow cast by the bottom of a wall outlet or window frame for a real-world example.

### Inset elements

Say you’re designing a “well” component that should feel like it’s recessed into the page.

```html
<!-- Inset Well Profile -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Before Adding Depth</div>
    <div class="bg-[#4b5563] h-48 flex items-center justify-center rounded-lg relative">
      <div class="w-48 h-32 bg-[#374151] rounded flex flex-col items-center justify-center p-4 text-center">
        <svg class="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
        <p class="text-xs font-bold text-white mb-1">Drag and drop to upload</p>
        <p class="text-[10px] text-slate-400">or <span class="text-blue-400">browse</span> to choose a file</p>
      </div>
    </div>
  </div>

  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Desired Profile</div>
    <div class="h-48 flex items-center justify-center border border-slate-200 rounded-lg relative overflow-hidden">
      <!-- Profile Side View (Inset) -->
      <div class="w-2 h-32 bg-[#374151] relative">
        <div class="absolute top-0 left-0 w-2 h-2 bg-[#4b5563] transform skew-y-[45deg] origin-top-left"></div> <!-- Top Shadow -->
        <div class="absolute bottom-0 left-0 w-2 h-2 bg-[#4b5563] transform skew-y-[-45deg] origin-bottom-left"></div> <!-- Bottom Highlight -->
      </div>
      <!-- Background Line -->
      <div class="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200"></div>
    </div>
  </div>

</div>
```

Looking slightly downward, only the bottom lip would be visible. Since it’s facing towards the sky, give that edge a slightly lighter color using a bottom border or inset shadow with a negative vertical offset:

```html
<!-- Inset Well (Bottom Highlight) -->
<div class="flex space-x-8 max-w-2xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Before</div>
    <div class="bg-[#4b5563] h-48 flex items-center justify-center rounded-lg relative">
      <div class="w-48 h-32 bg-[#374151] rounded flex flex-col items-center justify-center p-4 text-center">
        <!-- Content same as above -->
        <svg class="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
        <p class="text-xs font-bold text-white mb-1">Drag and drop to upload</p>
        <p class="text-[10px] text-slate-400">or <span class="text-blue-400">browse</span> to choose a file</p>
      </div>
    </div>
  </div>

  <div class="w-1/2 relative">
    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">After</div>
    <div class="bg-[#4b5563] h-48 flex items-center justify-center rounded-lg relative">
      <div class="w-48 h-32 bg-[#374151] rounded flex flex-col items-center justify-center p-4 text-center" style="box-shadow: 0 1px 0 hsla(0, 0%, 100%, .15);">
        <svg class="w-8 h-8 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
        <p class="text-xs font-bold text-white mb-1">Drag and drop to upload</p>
        <p class="text-[10px] text-slate-400">or <span class="text-blue-400">browse</span> to choose a file</p>
      </div>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[60px] left-8">
      <div class="w-8 h-px bg-red-300"></div>
      <div class="w-px h-8 bg-red-300"></div>
    </div>
    <div class="absolute bottom-[-20px] right-0 text-[10px] font-mono text-slate-500 w-full text-right">
      box-shadow: 0 1px 0 hsla(0, 0%, 100%, .15);
    </div>
  </div>

</div>
```

