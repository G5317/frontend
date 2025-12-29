Table content doesn’t have to be plain text, either. Add images if it makes sense, or introduce some color to enrich the existing data:

```html
<!-- Rich Table with Images and Badges -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white rounded-lg shadow-sm overflow-hidden w-full">
    <table class="w-full text-left">
      <thead class="bg-[#f8fafc] text-[10px] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
        <tr>
          <th class="px-6 py-3">Name</th>
          <th class="px-6 py-3">Policy</th>
          <th class="px-6 py-3">Location</th>
          <th class="px-6 py-3">Status</th>
          <th class="px-6 py-3"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 text-sm">
        <tr>
          <td class="px-6 py-4">
            <div class="flex items-center">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Molly" class="w-8 h-8 rounded-full mr-3">
              <div>
                <div class="font-bold text-slate-900">Molly Sanders</div>
                <div class="text-xs text-slate-500">VP of Sales</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">$20,000</div>
            <div class="text-xs text-slate-500">All-inclusive Policy</div>
          </td>
          <td class="px-6 py-4 text-slate-600">Denver, CO</td>
          <td class="px-6 py-4">
            <span class="bg-green-100 text-green-800 text-xs font-bold px-2 py-0.5 rounded-full">Approved</span>
          </td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
        <tr>
          <td class="px-6 py-4">
            <div class="flex items-center">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Michael" class="w-8 h-8 rounded-full mr-3">
              <div>
                <div class="font-bold text-slate-900">Michael Roberts</div>
                <div class="text-xs text-slate-500">Advisory Board</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">$5,000</div>
            <div class="text-xs text-slate-500">Basic Policy</div>
          </td>
          <td class="px-6 py-4 text-slate-600">New York, NY</td>
          <td class="px-6 py-4">
            <span class="bg-green-100 text-green-800 text-xs font-bold px-2 py-0.5 rounded-full">Approved</span>
          </td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
        <tr>
          <td class="px-6 py-4">
            <div class="flex items-center">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Devin" class="w-8 h-8 rounded-full mr-3">
              <div>
                <div class="font-bold text-slate-900">Devin Childs</div>
                <div class="text-xs text-slate-500">Marketing Manager</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">$5,000</div>
            <div class="text-xs text-slate-500">Basic Policy</div>
          </td>
          <td class="px-6 py-4 text-slate-600">Chicago, IL</td>
          <td class="px-6 py-4">
            <span class="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-0.5 rounded-full">Awaiting Approval</span>
          </td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

How about radio buttons? There’s nothing more boring than a stack of labels with little circles next to them.

```html
<!-- Boring Radio Buttons -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white p-8 rounded-lg shadow-sm w-full max-w-sm">
    <div class="flex justify-between items-center mb-6">
      <h3 class="text-lg font-medium text-slate-900">Change Plan</h3>
      <a href="#" class="text-xs font-bold text-slate-500 hover:text-slate-700">Cancel your plan</a>
    </div>
    
    <div class="space-y-4">
      <label class="flex items-center cursor-pointer">
        <input type="radio" name="plan" class="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500">
        <span class="ml-3 text-sm text-slate-700">Hobby - 1 GB ($5/mo)</span>
      </label>
      <label class="flex items-center cursor-pointer">
        <input type="radio" name="plan" checked class="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500">
        <span class="ml-3 text-sm text-slate-700">Growth - 5 GB ($10/mo)</span>
      </label>
      <label class="flex items-center cursor-pointer">
        <input type="radio" name="plan" class="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500">
        <span class="ml-3 text-sm text-slate-700">Business - 10 GB ($15/mo)</span>
      </label>
      <label class="flex items-center cursor-pointer">
        <input type="radio" name="plan" class="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500">
        <span class="ml-3 text-sm text-slate-700">Enterprise - 20 GB ($20/mo)</span>
      </label>
    </div>
  </div>
</div>
```

