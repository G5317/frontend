# Overlap elements to create layers

One of the most effective ways to create depth is to overlap different elements to make it feel like a design has multiple *layers*.

For example, instead of containing a card entirely within another element, offset it so it crosses the transition between two different backgrounds:

```html
<!-- Overlapping Elements Example -->
<div class="space-y-12 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Bad: Contained -->
  <div class="border border-slate-200 shadow-sm rounded-lg overflow-hidden">
    <div class="bg-blue-800 h-64 relative flex flex-col items-center justify-center p-8">
      <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Background" class="absolute inset-0 w-full h-full object-cover opacity-40">
      
      <h2 class="text-white text-2xl font-bold relative z-10 mb-8">Where do you want to go?</h2>
      
      <div class="bg-white rounded-lg p-4 shadow-lg relative z-10 w-full max-w-xl">
        <div class="flex space-x-4 mb-4 text-xs font-medium text-slate-500">
          <div class="flex items-center">Round trip <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>
          <div class="flex items-center">1 passenger <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>
          <div class="flex items-center">Economy <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>
        </div>
        <div class="flex space-x-2">
          <div class="flex-1 bg-slate-100 rounded px-3 py-2 flex items-center text-sm text-slate-700">
            <svg class="w-4 h-4 mr-2 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
            Toronto
          </div>
          <div class="flex items-center text-slate-400"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg></div>
          <div class="flex-1 bg-slate-100 rounded px-3 py-2 flex items-center text-sm text-slate-700">
            <svg class="w-4 h-4 mr-2 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
            Rome
          </div>
          <button class="bg-[#fbbf24] text-slate-900 font-bold px-6 py-2 rounded shadow-sm text-sm">Search</button>
        </div>
      </div>
    </div>
    <div class="bg-slate-50 p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-sm font-medium text-slate-700">Suggested trips for you</h3>
        <a href="#" class="text-xs font-bold text-blue-600">Explore all destinations</a>
      </div>
    </div>
  </div>

  <!-- Good: Overlapping -->
  <div class="border border-slate-200 shadow-sm rounded-lg overflow-hidden relative">
    <div class="bg-blue-800 h-64 relative flex flex-col items-center justify-center p-8 pb-16"> <!-- Added padding bottom -->
      <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" alt="Background" class="absolute inset-0 w-full h-full object-cover opacity-40">
      
      <h2 class="text-white text-2xl font-bold relative z-10 mb-8">Where do you want to go?</h2>
      
      <!-- Card with negative margin -->
      <div class="bg-white rounded-lg p-4 shadow-lg relative z-10 w-full max-w-xl -mb-24">
        <div class="flex space-x-4 mb-4 text-xs font-medium text-slate-500">
          <div class="flex items-center">Round trip <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>
          <div class="flex items-center">1 passenger <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>
          <div class="flex items-center">Economy <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg></div>
        </div>
        <div class="flex space-x-2">
          <div class="flex-1 bg-slate-100 rounded px-3 py-2 flex items-center text-sm text-slate-700">
            <svg class="w-4 h-4 mr-2 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
            Toronto
          </div>
          <div class="flex items-center text-slate-400"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg></div>
          <div class="flex-1 bg-slate-100 rounded px-3 py-2 flex items-center text-sm text-slate-700">
            <svg class="w-4 h-4 mr-2 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path></svg>
            Rome
          </div>
          <button class="bg-[#fbbf24] text-slate-900 font-bold px-6 py-2 rounded shadow-sm text-sm">Search</button>
        </div>
      </div>
    </div>
    
    <div class="bg-slate-50 p-6 pt-24"> <!-- Added padding top -->
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-sm font-medium text-slate-700">Suggested trips for you</h3>
        <a href="#" class="text-xs font-bold text-blue-600">Explore all destinations</a>
      </div>
      
      <div class="flex space-x-4 overflow-hidden">
         <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" class="w-48 h-32 object-cover rounded-lg">
         <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" class="w-48 h-32 object-cover rounded-lg">
      </div>
    </div>

    <!-- Code Highlight -->
    <div class="absolute top-[260px] left-12 flex items-center">
      <div class="w-8 h-px bg-red-300 mr-2"></div>
      <div class="h-16 w-px bg-red-300"></div>
      <div class="w-8 h-px bg-red-300 ml-2"></div>
      <span class="text-[10px] font-mono text-slate-500 ml-2">margin-bottom: -60px;</span>
    </div>
  </div>

</div>
```

