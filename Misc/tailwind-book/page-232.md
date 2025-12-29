You can even do something more complex, like a simplified world map:

```html
<!-- Complex Background Illustration -->
<div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm p-12 relative overflow-hidden">
  
  <!-- Dot Map (Simulated) -->
  <div class="absolute inset-0 flex items-center justify-center opacity-10">
    <div class="w-full max-w-2xl h-64 bg-[url('data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Ccircle cx=\'2\' cy=\'2\' r=\'2\' fill=\'%233b82f6\'/%3E%3C/svg%3E')] mask-image-world-map"></div>
    <!-- (Using CSS mask or similar technique would be ideal, here simulating with background image) -->
    <div class="absolute inset-0 bg-blue-100 opacity-20" style="mask-image: url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg'); -webkit-mask-image: url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg'); mask-repeat: no-repeat; mask-position: center; mask-size: contain;"></div>
  </div>

  <div class="relative z-10 text-center max-w-lg mx-auto py-12">
    <h2 class="text-3xl font-bold text-slate-900 mb-4">Join our newsletter</h2>
    <p class="text-slate-600 mb-8">Sign up for our newsletter to get new reviews each week.</p>
    
    <div class="flex shadow-sm rounded-md overflow-hidden">
      <input type="email" placeholder="Enter your email" class="flex-1 border border-slate-300 border-r-0 rounded-l-md px-4 py-3 text-sm focus:ring-0 focus:border-blue-500">
      <button class="bg-[#3b82f6] text-white font-bold text-sm px-6 py-3 uppercase tracking-wider hover:bg-blue-600">Sign Up</button>
    </div>
  </div>

</div>
```

Just like with a full background pattern, it’s best to keep the contrast low so nothing interferes with the content.

