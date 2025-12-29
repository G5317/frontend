```html
<!-- Background Image Contrast Issues -->
<div class="flex space-x-8 max-w-4xl mx-auto bg-white p-12">
  
  <div class="w-1/2 relative h-48 overflow-hidden">
    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Meeting" class="absolute inset-0 w-full h-full object-cover">
    <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      <h2 class="text-white text-2xl font-bold mb-2 drop-shadow-md">Meeting Room Scheduling<br>Made Easy</h2>
      <p class="text-white text-xs drop-shadow-sm mb-4">A hassle-free solution to booking meeting rooms</p>
      <button class="bg-[#0ea5e9] text-white text-xs font-bold py-2 px-4 rounded">Book a Demo</button>
    </div>
    
    <!-- Light Area Callout -->
    <div class="absolute bottom-[-30px] left-8 text-xs text-slate-600">Too light</div>
    <div class="absolute bottom-0 left-12 w-px h-16 bg-red-300"></div>
  </div>

  <div class="w-1/2 relative h-48 overflow-hidden">
    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Meeting" class="absolute inset-0 w-full h-full object-cover">
    <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
      <h2 class="text-slate-900 text-2xl font-bold mb-2">Meeting Room Scheduling<br>Made Easy</h2>
      <p class="text-slate-900 text-xs mb-4">A hassle-free solution to booking meeting rooms</p>
      <button class="bg-[#0ea5e9] text-white text-xs font-bold py-2 px-4 rounded">Book a Demo</button>
    </div>

    <!-- Dark Area Callout -->
    <div class="absolute bottom-[-30px] right-8 text-xs text-slate-600">Too dark</div>
    <div class="absolute bottom-0 right-12 w-px h-24 bg-red-300"></div>
  </div>

</div>
```

To solve this problem, you need to *reduce* the dynamics in the image to make the contrast between the text and the background more consistent.

### Add an overlay

One way to increase the overall text contrast is to add a semi-transparent overlay to the background image.

```html
<!-- Overlay Solution -->
<div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm font-sans">
  <div class="h-16 flex items-center justify-between px-6 border-b border-slate-100">
    <div class="flex items-center space-x-2 text-sky-600">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path></svg>
      <span class="font-bold text-slate-800 tracking-tight">Roommate</span>
    </div>
    <div class="flex items-center space-x-4 text-xs font-semibold">
      <a href="#" class="text-slate-600">Sign in</a>
      <button class="border border-slate-200 rounded px-3 py-1.5 text-slate-600 hover:bg-slate-50">Schedule a Demo</button>
    </div>
  </div>

  <div class="relative h-96 flex items-center justify-center text-center px-4 overflow-hidden">
    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Team meeting" class="absolute inset-0 w-full h-full object-cover">
    
    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-black/55"></div>
    
    <div class="relative z-10 max-w-lg">
      <h1 class="text-4xl font-bold text-white mb-4 leading-tight">Meeting Room Scheduling<br>Made Easy</h1>
      <p class="text-white text-lg mb-8 font-light">A hassle-free solution to booking meeting rooms</p>
      <button class="bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold py-3 px-8 rounded text-sm transition-colors shadow-lg">
        Book a Demo
      </button>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[-30px] left-12 text-[10px] font-mono text-slate-500">
      background-color: hsla(0, 0%, 0%, .55);
    </div>
    <div class="absolute bottom-0 left-20 w-px h-12 bg-red-300"></div>
  </div>
</div>
```

