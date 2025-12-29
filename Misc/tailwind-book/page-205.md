### Colorize the image

Another way to help text stand out against an image is to colorize the image with a single color.

Some photo editing software includes this as a first-class feature, but if yours doesn’t, you can create this effect in three steps:

1.  **Lower the image contrast**, to balance things out a bit.
2.  **Desaturate the image**, to remove any existing color.
3.  **Add a solid fill**, using the “multiply” blend mode.

```html
<!-- Colorized Image Background -->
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

  <div class="relative h-96 flex items-center justify-center text-center px-4 overflow-hidden bg-[#035581]">
    <!-- Desaturated Low Contrast Image -->
    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Team meeting" class="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50 grayscale contrast-50">
    
    <div class="relative z-10 max-w-lg">
      <h1 class="text-4xl font-bold text-white mb-4 leading-tight">Meeting Room Scheduling<br>Made Easy</h1>
      <p class="text-white text-lg mb-8 font-light">A hassle-free solution to booking meeting rooms</p>
      <button class="bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold py-3 px-8 rounded text-sm transition-colors shadow-lg">
        Book a Demo
      </button>
    </div>

    <!-- Code Highlight -->
    <div class="absolute bottom-[-30px] left-12 text-[10px] font-mono text-slate-500 text-left">
      Color: #035581<br>
      Blending mode: Multiply
    </div>
    <div class="absolute bottom-0 left-20 w-px h-12 bg-red-300"></div>
  </div>
</div>
```

This can also be a great way to make a background image pair more nicely with your existing brand colors.

