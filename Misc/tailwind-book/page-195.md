You could also make an element taller than its parent, so it overlaps on both sides:

```html
<!-- Dual Overlap Example -->
<div class="space-y-12 max-w-4xl mx-auto p-12 bg-white">
  
  <div class="border border-slate-200 shadow-sm rounded-lg overflow-hidden flex items-center">
    <div class="w-full bg-[#1e3a5f] h-64 flex items-center pl-12 pr-4 relative">
      <div class="w-1/2 text-white pr-8">
        <h2 class="text-xl font-bold mb-2">Special offer for existing customers</h2>
        <p class="text-xs text-[#93c5fd] mb-6 leading-relaxed">Already a customer? You can renew or extend your license for less.</p>
        <a href="#" class="text-xs font-bold text-white hover:underline flex items-center">
          Learn about other ways to renew your license <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </div>

      <!-- Overlapping Card -->
      <div class="w-80 bg-white rounded-lg p-6 shadow-xl relative z-10 -my-12 mr-12">
        <div class="flex items-center mb-4">
          <div class="w-8 h-8 rounded bg-[#e0f2fe] flex items-center justify-center text-[#0ea5e9] mr-3">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h3 class="font-bold text-slate-900 text-sm">Renew your license</h3>
        </div>
        <p class="text-[10px] text-slate-500 mb-6">You currently have <strong>2</strong> seats with your license.</p>
        
        <div class="bg-slate-50 rounded p-4 mb-4">
          <div class="flex justify-between items-center mb-2">
            <span class="text-[10px] font-bold text-slate-500 uppercase">License Volume</span>
            <span class="bg-white border border-slate-200 px-2 py-0.5 rounded text-xs font-bold text-slate-700">4</span>
          </div>
          <!-- Slider Simulated -->
          <div class="h-1 bg-slate-200 rounded-full relative">
            <div class="absolute left-0 w-1/3 h-full bg-green-400 rounded-full"></div>
            <div class="absolute left-1/3 top-1/2 -translate-y-1/2 w-4 h-4 bg-white border border-slate-300 rounded-full shadow-sm flex items-center justify-center">
              <svg class="w-2 h-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
              <svg class="w-2 h-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between mb-4">
          <div class="text-2xl font-bold text-slate-900">$196</div>
          <p class="text-[10px] text-slate-500 w-32 leading-tight text-right">This price is only available to existing customers.</p>
        </div>

        <button class="w-full bg-[#38bdf8] hover:bg-[#0ea5e9] text-white font-bold text-xs py-3 rounded shadow-sm uppercase tracking-wider">Renew License</button>
      </div>

      <!-- Code Highlight -->
      <div class="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2">
        <div class="h-8 w-px bg-red-300 absolute -top-8 left-0"></div>
        <span class="text-[10px] font-mono text-slate-500 whitespace-nowrap pl-2">margin: -60px 0 -60px 0;</span>
      </div>
    </div>
  </div>

</div>
```

Overlapping elements can add depth to smaller components too, for example the controls on this carousel:

```html
<!-- Carousel Controls Overlap -->
<div class="flex justify-center p-12 bg-white">
  <div class="relative max-w-xl w-full">
    <div class="bg-white rounded-lg shadow-lg overflow-hidden flex">
      <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Testimonial" class="w-1/3 object-cover">
      <div class="w-2/3 p-8 flex flex-col justify-center">
        <div class="text-4xl text-blue-500 font-serif leading-none mb-2">“</div>
        <p class="text-sm text-slate-600 italic mb-4 leading-relaxed">I can't believe the difference this tool has made to our workflow. Now I can see exactly what needs to be done. We were overwhelmed and missing crucial deadlines before.</p>
        <div class="flex items-center">
          <div class="h-px w-4 bg-blue-500 mr-2"></div>
          <span class="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Whitney Kendall, ServerKit</span>
        </div>
      </div>
    </div>

    <!-- Controls -->
    <button class="absolute left-0 top-1/2 -translate-y-1/2 -ml-5 w-10 h-10 bg-[#3b82f6] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-[#2563eb]">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
    </button>
    <button class="absolute right-0 top-1/2 -translate-y-1/2 -mr-5 w-10 h-10 bg-[#3b82f6] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-[#2563eb]">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7 7H3"></path></svg>
    </button>

    <!-- Pagination Dots -->
    <div class="absolute -bottom-8 left-0 right-0 flex justify-center space-x-2">
      <div class="w-2 h-2 rounded-full border border-[#3b82f6]"></div>
      <div class="w-2 h-2 rounded-full bg-[#3b82f6]"></div>
      <div class="w-2 h-2 rounded-full bg-[#3b82f6]"></div>
      <div class="w-2 h-2 rounded-full bg-[#3b82f6]"></div>
      <div class="w-2 h-2 rounded-full bg-[#3b82f6]"></div>
    </div>

    <!-- Code Highlights -->
    <div class="absolute bottom-[-40px] left-[-20px] text-[10px] font-mono text-slate-500">margin-left: -24px;</div>
    <div class="absolute bottom-[-40px] right-[-20px] text-[10px] font-mono text-slate-500">margin-right: -24px;</div>
  </div>
</div>
```

### Overlapping images

This technique can work great with images as well, but without special

