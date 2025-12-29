### Use a repeating pattern

Another approach is to add a subtle repeatable pattern, like this one from [Hero Patterns](http://www.heropatterns.com/):

```html
<!-- Background Pattern Example -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12">
  <div class="bg-white shadow-lg flex overflow-hidden">
    <div class="w-1/2 relative">
      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Paul" class="w-full h-full object-cover grayscale opacity-50 mix-blend-multiply">
      <div class="absolute inset-0 bg-cyan-100 opacity-50"></div>
    </div>
    
    <div class="w-1/2 p-12 relative overflow-hidden">
      <!-- Topography Pattern -->
      <div class="absolute top-0 right-0 w-full h-32 bg-[#06b6d4]" style="background-image: url('data:image/svg+xml,%3Csvg width=\'100\' height=\'20\' viewBox=\'0 0 100 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 12.878 60.272 11 50 11c-10.358 0-16.364 1.347-26.041 4.972-2.35.94-4.736 1.891-7.132 2.706-.56.191-1.12.374-1.678.548.01.26.03.518.06.774h6.066l-.091-.255zm57.632-13.928C69.647 2.222 64.271 1 54 1c-10.358 0-16.364 1.347-26.041 4.972-2.35.94-4.736 1.891-7.132 2.706a130.655 130.655 0 0 0-1.678.548c.01.26.03.518.06.774h6.066l-.091-.255c.357-.13.72-.264 1.088-.402l1.768-.661C37.64 5.347 43.647 4 54 4c10.271 0 15.362 1.222 24.629 4.928C81 9.855 83.376 10.833 85.625 11.62c.732.256 1.458.502 2.175.727C85.5 8.65 82.5 7.15 78.816 6.072zM0 18.472c2.875.963 5.4 1.813 7.816 2.528h6.225c-2.51-.73-5.139-1.691-8.233-2.928C3.888 16.878.272 16 0 16v2.472zM0 4.472c2.875.963 5.4 1.813 7.816 2.528h6.225c-2.51-.73-5.139-1.691-8.233-2.928C3.888 2.878.272 2 0 2v2.472z\' fill=\'%23ffffff\' fill-opacity=\'0.1\' fill-rule=\'evenodd\'/%3E%3C/svg%3E');">
        <div class="h-full flex items-center px-8">
          <h2 class="text-3xl font-extrabold text-white relative z-10">About me</h2>
        </div>
      </div>
      
      <div class="pt-24 text-sm text-slate-600 leading-relaxed font-serif">
        <p>Hi, I’m Paul! I’m a web designer from Halifax, Nova Scotia. I’ve been designing websites for over 10 years working with small startups and large corporations.</p>
      </div>
    </div>
  </div>
</div>
```

You don’t have to necessarily repeat it across the entire background, either — a pattern designed to repeat along a single edge can look great, too.

```html
<!-- Footer Pattern -->
<div class="max-w-4xl mx-auto bg-[#2d3748] text-slate-400 p-12 pb-0 relative overflow-hidden">
  <div class="flex justify-between mb-16 relative z-10">
    <div class="space-y-4">
      <a href="#" class="block text-white font-bold hover:text-white">Locations</a>
      <a href="#" class="block hover:text-white">Plans & Pricing</a>
      <a href="#" class="block hover:text-white">Mission</a>
      <a href="#" class="block hover:text-white">Enterprise</a>
      <a href="#" class="block hover:text-white">Events</a>
    </div>
    
    <div class="space-y-4">
      <a href="#" class="block hover:text-white">Careers</a>
      <a href="#" class="block hover:text-white">Press</a>
      <a href="#" class="block hover:text-white">Blog</a>
      <a href="#" class="block hover:text-white">FAQ</a>
      <a href="#" class="block hover:text-white">Broker Partnership</a>
    </div>

    <div class="space-y-4">
      <a href="#" class="block hover:text-white">Referral Program</a>
      <a href="#" class="block hover:text-white">CoSpace Magazine</a>
      <a href="#" class="block hover:text-white">Terms of Service</a>
    </div>

    <div>
      <h3 class="text-white font-bold mb-4">Newsletter</h3>
      <p class="text-sm mb-4 text-[#718096]">Sign up for our newsletter to receive updates every week.</p>
      <div class="flex">
        <input type="email" placeholder="Enter your email" class="bg-white rounded-l px-4 py-2 text-sm text-slate-900 w-48">
        <button class="bg-[#4a5568] hover:bg-[#718096] text-white px-4 py-2 rounded-r">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Dot Pattern -->
  <div class="absolute bottom-0 left-0 w-full h-24 opacity-10" style="background-image: radial-gradient(#ffffff 2px, transparent 2px); background-size: 16px 16px;"></div>
</div>
```

Keep the contrast between the background and the pattern pretty low to ensure readability.

