### Light comes from above

Take a look at the panelling on this door:

```html
<!-- Light Source Illustration -->
<div class="max-w-2xl mx-auto p-12 bg-white flex flex-col items-center">
  <div class="relative w-full h-48 overflow-hidden rounded-lg mb-8">
    <img src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="Blue Door Detail" class="w-full h-full object-cover">
  </div>

  <div class="flex items-center space-x-12">
    <!-- Diagram -->
    <div class="relative w-32 h-48">
      <!-- Light Source -->
      <div class="absolute -top-8 right-0 w-8 h-8 rounded-full border border-slate-400"></div>
      <div class="absolute -top-4 right-4 w-px h-8 bg-slate-300 transform -rotate-45"></div>
      <div class="absolute -top-4 right-4 w-px h-8 bg-slate-300 transform rotate-45 opacity-0"></div> <!-- Just to balance visually if needed, omitted in original -->
      
      <!-- Panel Profile -->
      <div class="absolute bottom-0 left-8 w-8 h-32 bg-[#93c5fd]"></div>
      <div class="absolute bottom-32 left-8 w-8 h-4 bg-[#bfdbfe] transform skew-y-12 origin-bottom-left"></div> <!-- Top bevel -->
      <!-- Dotted Lines -->
      <div class="absolute top-8 right-4 w-px h-24 border-l border-dashed border-slate-400 transform rotate-[25deg] origin-top-right"></div>
      <div class="absolute top-12 right-4 w-px h-40 border-l border-dashed border-slate-400 transform rotate-[15deg] origin-top-right"></div>

      <!-- Labels -->
      <div class="absolute top-0 right-[-100px] text-xs text-slate-600">Light source</div>
      <div class="absolute top-16 right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-300 mr-2"></div>
        <span class="text-[10px] text-slate-500 w-32 leading-tight">Gets most amount of light</span>
      </div>
      <div class="absolute bottom-8 right-[-140px] flex items-center">
        <div class="w-16 h-px bg-red-300 mr-2"></div>
        <span class="text-[10px] text-slate-500 w-32 leading-tight">Gets least amount of light</span>
      </div>
    </div>
  </div>
</div>
```

Even though you’re just looking at a flat image, it’s still pretty obvious that the panels on the door are raised. Why is that?

Notice how the top edge of the panel is lighter? That’s because it’s angled towards the sky and receives more light. Similarly, the bottom edge is darker because it’s angled *away* from the sky, receiving *less* light.

The only way those edges could possibly be oriented that way is if the panel itself is raised, so that’s how our brains perceive it.

