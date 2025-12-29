```html
<!-- Grey Usage Example -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-8 rounded-lg overflow-hidden relative">
  <div class="space-y-8">
    <div class="flex space-x-8">
      <div class="w-1/3">
        <h3 class="text-sm font-medium text-slate-900 mb-1">Profile</h3>
        <p class="text-xs text-slate-500 leading-relaxed">This information will be shown publicly so be careful what information your provide.</p>
      </div>
      <div class="w-2/3 space-y-6">
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">First Name</label>
          <input type="text" class="w-full border border-slate-300 rounded p-2 text-sm bg-white">
        </div>
        
        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Picture</label>
          <button class="bg-white border border-slate-300 text-slate-700 font-bold text-xs py-2 px-4 rounded shadow-sm hover:bg-slate-50">Change picture</button>
        </div>

        <div>
          <label class="block text-xs font-medium text-slate-700 mb-1">Username</label>
          <input type="text" class="w-full border border-slate-300 rounded p-2 text-sm bg-white">
        </div>
      </div>
    </div>

    <div class="border-t border-slate-200 pt-8 flex space-x-8">
      <div class="w-1/3">
        <h3 class="text-sm font-medium text-slate-900 mb-1">Billing</h3>
        <p class="text-xs text-slate-500 leading-relaxed">This information will be shown publicly so be careful what information your provide.</p>
      </div>
      <div class="w-2/3">
        <label class="block text-xs font-medium text-slate-700 mb-1">Payment method</label>
        <div class="w-full border border-slate-300 rounded p-4 bg-slate-50 flex justify-between items-center">
          <div>
            <div class="text-sm font-bold text-slate-900">Visa ending in 5555</div>
            <div class="text-xs text-slate-500">expires 1/2019</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Callouts -->
  <div class="absolute inset-0 pointer-events-none">
    <!-- Darkest Grey -->
    <div class="absolute top-[160px] right-12 flex items-center">
      <div class="w-12 h-px bg-red-300 mr-2"></div>
      <div class="w-4 h-4 bg-[#111827] rounded shadow-sm border border-white"></div>
      <span class="text-[10px] text-slate-700 ml-2">Darkest Grey</span>
    </div>
    
    <!-- Dark Grey -->
    <div class="absolute top-[215px] right-12 flex items-center">
      <div class="w-32 h-px bg-red-300 mr-2"></div>
      <div class="w-4 h-4 bg-[#4b5563] rounded shadow-sm border border-white"></div>
      <span class="text-[10px] text-slate-700 ml-2">Dark Grey</span>
    </div>

    <!-- Grey -->
    <div class="absolute top-[265px] right-12 flex items-center">
      <div class="w-12 h-px bg-red-300 mr-2"></div>
      <div class="w-4 h-4 bg-[#9ca3af] rounded shadow-sm border border-white"></div>
      <span class="text-[10px] text-slate-700 ml-2">Grey</span>
    </div>

    <!-- Light Grey -->
    <div class="absolute top-[315px] right-12 flex items-center">
      <div class="w-16 h-px bg-red-300 mr-2"></div>
      <div class="w-4 h-4 bg-[#e5e7eb] rounded shadow-sm border border-white"></div>
      <span class="text-[10px] text-slate-700 ml-2">Light Grey</span>
    </div>

    <!-- Lightest Grey -->
    <div class="absolute top-[365px] right-12 flex items-center">
      <div class="w-8 h-px bg-red-300 mr-2"></div>
      <div class="w-4 h-4 bg-[#f9fafb] rounded shadow-sm border border-slate-200"></div>
      <span class="text-[10px] text-slate-700 ml-2">Lightest Grey</span>
    </div>
  </div>
</div>
```

You’ll need more greys than you think, too — three or four shades might sound like plenty but it won’t be long before you wish you had something a little darker than shade #2 but a little lighter than shade #3.

In practice, you want 8-10 shades to choose from (more on this in “*Define your shades up front*”). Not so many that you waste time deciding between shade #77 and shade #78, but enough to make sure you don’t have to compromise too much.

```html
<!-- Grey Scale -->
<div class="flex justify-center space-x-4 p-8 bg-white">
  <div class="w-12 h-8 rounded bg-slate-900"></div>
  <div class="w-12 h-8 rounded bg-slate-800"></div>
  <div class="w-12 h-8 rounded bg-slate-600"></div>
  <div class="w-12 h-8 rounded bg-slate-500"></div>
  <div class="w-12 h-8 rounded bg-slate-400"></div>
  
  <div class="w-12 h-8 rounded bg-slate-300"></div>
  <div class="w-12 h-8 rounded bg-slate-200"></div>
  <div class="w-12 h-8 rounded bg-slate-100"></div>
  <div class="w-12 h-8 rounded bg-slate-50 border border-slate-100"></div>
  <div class="w-12 h-8 rounded bg-white border border-slate-100"></div>
</div>
```

True black tends to look pretty unnatural, so start with a really dark grey and work your way up to white in steady increments.

