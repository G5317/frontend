# Supercharge the defaults

You don’t always have to add new elements to a design to add flare — there are a lot of ways to liven up a page by “supercharging” what’s already there.

For example, if your design includes a bulleted list, try replacing the bullets with icons:

```html
<!-- Bulleted List Upgrade -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white">
  
  <!-- Boring List -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm p-8 rounded-lg">
    <h3 class="font-bold text-slate-900 text-sm mb-6">Everything you need in one place</h3>
    <ul class="list-disc list-inside space-y-4 text-xs text-slate-600 marker:text-slate-400">
      <li>Create your own online presence</li>
      <li>Manage all of your products and inventory</li>
      <li>Effortlessly complete order fulfillment</li>
    </ul>
  </div>

  <!-- Supercharged List -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm p-8 rounded-lg">
    <h3 class="font-bold text-slate-900 text-sm mb-6">Everything you need in one place</h3>
    <ul class="space-y-4">
      <li class="flex items-center text-xs text-slate-600">
        <svg class="w-4 h-4 text-[#3b82f6] mr-3 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
        Create your own online presence
      </li>
      <li class="flex items-center text-xs text-slate-600">
        <svg class="w-4 h-4 text-[#3b82f6] mr-3 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
        Manage all of your products and inventory
      </li>
      <li class="flex items-center text-xs text-slate-600">
        <svg class="w-4 h-4 text-[#3b82f6] mr-3 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
        Effortlessly complete order fulfillment
      </li>
    </ul>
  </div>

</div>
```

Checkmarks and arrows are great generic choices for a lot of situations, but you can also use something more specific to your content, like a padlock icon for a list of security-related features:

```html
<!-- Custom Icon List -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white mt-8">
  
  <!-- Boring List -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm p-8 rounded-lg">
    <h3 class="font-bold text-slate-900 text-sm mb-6">Protecting your customers and income</h3>
    <ul class="list-disc list-inside space-y-4 text-xs text-slate-600 marker:text-slate-400 leading-relaxed">
      <li>Machine learning monitors suspicions transactions</li>
      <li>No fee when your customer disputes a payment</li>
    </ul>
  </div>

  <!-- Supercharged List (Custom Icons) -->
  <div class="w-1/2 bg-white border border-slate-200 shadow-sm p-8 rounded-lg">
    <h3 class="font-bold text-slate-900 text-sm mb-6">Protecting your customers and income</h3>
    <ul class="space-y-6">
      <li class="flex items-start text-xs text-slate-600 leading-relaxed">
        <div class="w-8 h-8 rounded-full bg-[#94a3b8] flex items-center justify-center text-white mr-4 shrink-0">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
        </div>
        Machine learning monitors suspicions transactions
      </li>
      <li class="flex items-start text-xs text-slate-600 leading-relaxed">
        <div class="w-8 h-8 rounded-full bg-[#94a3b8] flex items-center justify-center text-white mr-4 shrink-0">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
        </div>
        No fee when your customer disputes a payment
      </li>
    </ul>
  </div>

</div>
```

