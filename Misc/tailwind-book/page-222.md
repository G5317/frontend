If you’re working on a form, using custom checkboxes and radio buttons is an easy way to add some color to the design:

```html
<!-- Custom Form Controls -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Default Controls -->
  <div class="w-1/2 bg-slate-50 border border-slate-200 shadow-sm p-8 rounded-lg">
    <div class="mb-8">
      <label class="flex items-center space-x-3">
        <input type="checkbox" checked class="rounded border-slate-300 text-blue-500 focus:ring-blue-500">
        <span class="text-sm font-medium text-slate-700">Do you own a business?</span>
      </label>
    </div>

    <div class="space-y-4">
      <p class="text-xs font-bold text-slate-700">What type of business to you run?</p>
      <label class="flex items-start space-x-3">
        <input type="radio" name="business-type-1" checked class="mt-0.5 border-slate-300 text-blue-500 focus:ring-blue-500">
        <div>
          <span class="block text-sm font-medium text-slate-700">Service Business</span>
          <span class="block text-xs text-slate-500">The products you provide are intagible <em>(no physical form)</em>.</span>
        </div>
      </label>
      <label class="flex items-start space-x-3">
        <input type="radio" name="business-type-1" class="mt-0.5 border-slate-300 text-blue-500 focus:ring-blue-500">
        <div>
          <span class="block text-sm font-medium text-slate-700">Merchandising Business</span>
          <span class="block text-xs text-slate-500">You buy products at wholesale prices and sell them at retail price.</span>
        </div>
      </label>
      <label class="flex items-start space-x-3">
        <input type="radio" name="business-type-1" class="mt-0.5 border-slate-300 text-blue-500 focus:ring-blue-500">
        <div>
          <span class="block text-sm font-medium text-slate-700">Manufacturing Business</span>
        </div>
      </label>
    </div>
  </div>

  <!-- Custom Controls -->
  <div class="w-1/2 bg-slate-50 border border-slate-200 shadow-sm p-8 rounded-lg">
    <div class="mb-8">
      <label class="flex items-center space-x-3">
        <div class="w-5 h-5 bg-[#6366f1] rounded flex items-center justify-center text-white">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <span class="text-sm font-medium text-slate-700">Do you own a business?</span>
      </label>
    </div>

    <div class="space-y-4">
      <p class="text-xs font-bold text-slate-700">What type of business to you run?</p>
      <label class="flex items-start space-x-3">
        <div class="w-5 h-5 rounded-full border-2 border-[#6366f1] flex items-center justify-center mt-0.5">
          <div class="w-2.5 h-2.5 bg-[#6366f1] rounded-full"></div>
        </div>
        <div>
          <span class="block text-sm font-medium text-slate-700">Service Business</span>
          <span class="block text-xs text-slate-500">The products you provide are intagible <em>(no physical form)</em>.</span>
        </div>
      </label>
      <label class="flex items-start space-x-3">
        <div class="w-5 h-5 rounded-full border-2 border-slate-300 mt-0.5 bg-white"></div>
        <div>
          <span class="block text-sm font-medium text-slate-700">Merchandising Business</span>
          <span class="block text-xs text-slate-500">You buy products at wholesale prices and sell them at retail price.</span>
        </div>
      </label>
      <label class="flex items-start space-x-3">
        <div class="w-5 h-5 rounded-full border-2 border-slate-300 mt-0.5 bg-white"></div>
        <div>
          <span class="block text-sm font-medium text-slate-700">Manufacturing Business</span>
        </div>
      </label>
    </div>
  </div>

</div>
```

Just using one of your brand colors for the selected states instead of the browser defaults is often enough to take something from feeling boring to feeling polished and well-designed.

