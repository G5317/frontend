### Creating depth with color

In general (*especially with shades of the same color*), lighter objects feel closer to us and darker objects feel further away.

Make an element lighter than the background color to make it feel like it’s raised off of the page, or darker than the background color if you want it to feel inset like a well:

```html
<!-- Depth with Color -->
<div class="max-w-2xl mx-auto bg-[#e5e7eb] p-12 relative flex flex-col items-center">
  
  <!-- Raised Card (Lighter) -->
  <div class="bg-white rounded-lg p-8 w-full max-w-sm mb-6 relative">
    <h2 class="text-xl font-bold text-center text-slate-900 mb-6">Log in to your account</h2>
    
    <div class="space-y-4">
      <input type="text" placeholder="Username" class="w-full bg-[#f3f4f6] border border-[#d1d5db] rounded px-4 py-3 text-sm">
      <div class="relative">
        <input type="password" placeholder="Password" class="w-full bg-[#f3f4f6] border border-[#d1d5db] rounded px-4 py-3 text-sm">
        <a href="#" class="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-bold text-[#6366f1]">Forgot?</a>
      </div>
      <button class="w-full bg-[#7c83db] text-white font-bold py-3 rounded text-sm shadow-sm">Sign in</button>
    </div>

    <!-- Callout Line -->
    <div class="absolute top-1/2 left-[-40px] h-32 w-px bg-red-300 transform -translate-y-1/2"></div>
    <div class="absolute top-1/2 left-[-40px] h-px w-8 bg-red-300 transform -translate-y-1/2"></div>
    <div class="absolute top-full left-[-40px] mt-8 text-xs text-slate-700 whitespace-nowrap">Lighter = Closer element</div>
  </div>

  <!-- Inset Well (Darker) -->
  <div class="bg-[#d1d5db] rounded-lg p-6 w-full max-w-sm text-center relative">
    <p class="text-sm text-slate-600">Don't have an account? <a href="#" class="font-bold text-slate-900">Get Started</a></p>

    <!-- Callout Line -->
    <div class="absolute top-1/2 right-[-40px] h-12 w-px bg-red-300 transform -translate-y-1/2"></div>
    <div class="absolute top-1/2 right-[-40px] h-px w-8 bg-red-300 transform -translate-y-1/2 -translate-x-full"></div>
    <div class="absolute top-full right-[-40px] mt-8 text-xs text-slate-700 whitespace-nowrap">Darker = Further away element</div>
  </div>

</div>
```

This is just as applicable to non-flat designs, too — color is just another tool in your toolbelt for conveying distance.

