...or to highlight active navigation items:

```html
<!-- Navigation Accent Border -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Plain Navigation -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden h-32">
    <div class="flex items-center px-6 h-16 border-b border-slate-200">
      <div class="w-6 h-6 bg-[#206bc4] rounded mr-12 transform rotate-45"></div>
      <nav class="flex space-x-6 text-xs font-bold text-slate-500">
        <a href="#" class="hover:text-slate-900">Dashboard</a>
        <a href="#" class="hover:text-slate-900">Orders</a>
        <a href="#" class="text-[#206bc4]">Products</a>
        <a href="#" class="hover:text-slate-900">Discounts</a>
      </nav>
    </div>
    <div class="p-6">
      <h3 class="font-bold text-slate-900 text-sm">Products</h3>
    </div>
  </div>

  <!-- Accent Navigation -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden h-32">
    <div class="flex items-center px-6 h-16 border-b border-slate-200">
      <div class="w-6 h-6 bg-[#206bc4] rounded mr-12 transform rotate-45"></div>
      <nav class="flex space-x-6 text-xs font-bold text-slate-500 h-full">
        <a href="#" class="flex items-center hover:text-slate-900">Dashboard</a>
        <a href="#" class="flex items-center hover:text-slate-900">Orders</a>
        <a href="#" class="flex items-center text-[#206bc4] border-b-2 border-[#206bc4]">Products</a>
        <a href="#" class="flex items-center hover:text-slate-900">Discounts</a>
      </nav>
    </div>
    <div class="p-6">
      <h3 class="font-bold text-slate-900 text-sm">Products</h3>
    </div>
  </div>

</div>
```

...or along the side of an alert message:

```html
<!-- Alert Accent Border -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Plain Alert -->
  <div class="w-1/2 bg-[#f0f9ff] p-4 rounded-md">
    <div class="flex">
      <svg class="w-5 h-5 text-[#3b82f6] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <div>
        <h3 class="text-sm font-bold text-[#1e3a8a]">Pro user feature</h3>
        <p class="text-xs text-[#1e40af] mt-1 leading-relaxed">
          This is a feature available to Pro users at an additional cost. Check out our <a href="#" class="underline">pricing information</a> to learn more and activate a free trial.
        </p>
      </div>
    </div>
  </div>

  <!-- Accent Alert -->
  <div class="w-1/2 bg-[#f0f9ff] p-4 border-l-4 border-[#3b82f6]">
    <div class="flex">
      <svg class="w-5 h-5 text-[#3b82f6] mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      <div>
        <h3 class="text-sm font-bold text-[#1e3a8a]">Pro user feature</h3>
        <p class="text-xs text-[#1e40af] mt-1 leading-relaxed">
          This is a feature available to Pro users at an additional cost. Check out our <a href="#" class="underline">pricing information</a> to learn more and activate a free trial.
        </p>
      </div>
    </div>
  </div>

</div>
```

...or as a short accent underneath a headline:

```html
<!-- Headline Accent -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <div class="w-1/2">
    <h2 class="text-lg font-normal text-slate-900 mb-4">Here to help every step of the way</h2>
    <p class="text-sm text-slate-600 leading-relaxed">Think of us as your very own help desk, with free, around-the-clock support. Contact us anytime, we're here to help 24 hours, 7 days a week.</p>
  </div>

  <div class="w-1/2">
    <h2 class="text-lg font-normal text-slate-900 mb-2">Here to help every step of the way</h2>
    <div class="w-12 h-1 bg-[#5c9ce6] mb-6"></div>
    <p class="text-sm text-slate-600 leading-relaxed">Think of us as your very own help desk, with free, around-the-clock support. Contact us anytime, we're here to help 24 hours, 7 days a week.</p>
  </div>

</div>
```

