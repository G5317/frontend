# Align with readability in mind

In general, text should be aligned to match the direction of the language it’s written in. For English (*and most other languages*), that means that the vast majority of text should be left-aligned.

```html
<!-- Left Alignment Example -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden p-6 mt-12">
  <div class="flex space-x-4">
    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Amanda Wagner" class="w-12 h-12 rounded-full">
    <div class="flex-1">
      <div class="flex justify-between items-baseline mb-1">
        <h3 class="text-sm font-bold text-slate-900">Amanda Wagner</h3>
        <span class="text-xs text-slate-500">8h ago</span>
      </div>
      <p class="text-xs text-slate-500 mb-2">Human Resources Specialist</p>
      
      <!-- Alignment Indicator -->
      <div class="relative">
        <div class="absolute top-0 left-0 h-full border-l border-red-300 -ml-4"></div>
        <div class="absolute bottom-[-20px] left-0 text-[10px] font-mono text-slate-500 -ml-4">text-align: left;</div>
        
        <p class="text-xs text-slate-500 mb-4 leading-relaxed text-left">
          Join us on November 27th for our 1st Dribbble meetup in Waterloo! Calling all designers, UI/UXers, illustrators and other creatives from the KW and surrounding area together to talk shop, mingle, and walk away with some great swag!
        </p>
      </div>

      <div class="flex space-x-6 text-slate-500">
        <div class="flex items-center space-x-1 cursor-pointer hover:text-slate-700">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.534 0-1.029.253-1.334.687L7 10m7 0L7 10m-3 0h3m-3 0H3m3 0v10c0 1.1.9 2 2 2h3"></path></svg>
          <span class="text-xs font-bold">23</span>
        </div>
        <div class="flex items-center space-x-1 cursor-pointer hover:text-slate-700">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
          <span class="text-xs font-bold">17</span>
        </div>
        <div class="flex items-center space-x-1 cursor-pointer hover:text-slate-700">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
          <span class="text-xs font-bold">Share</span>
        </div>
      </div>
    </div>
  </div>
</div>
```

Other alignment options do have their place though, you just need to use them effectively.

### Don’t center long form text

Center-alignment can look great for headlines or short, independent blocks of text.

```html
<!-- Centered Features -->
<div class="max-w-4xl mx-auto bg-white border border-slate-200 shadow-sm p-12">
  <div class="grid grid-cols-3 gap-8 text-center">
    <!-- Feature 1 -->
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-sky-500 mb-4">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
      </div>
      <h3 class="font-bold text-sm text-slate-900 mb-2">Beautiful templates</h3>
      <p class="text-xs text-slate-500 leading-relaxed">Our templates are all you need to stand out from the rest of the competition.</p>
    </div>

    <!-- Feature 2 -->
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-4">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
      </div>
      <h3 class="font-bold text-sm text-slate-900 mb-2">Sell online</h3>
      <p class="text-xs text-slate-500 leading-relaxed">We provide you with everything you need to run a successful business online.</p>
    </div>

    <!-- Feature 3 -->
    <div class="flex flex-col items-center">
      <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-500 mb-4">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
      </div>
      <h3 class="font-bold text-sm text-slate-900 mb-2">Grow your Audience</h3>
      <p class="text-xs text-slate-500 leading-relaxed">Our marketing tools enable you to engage directly with your audience.</p>
    </div>
  </div>
</div>
```

