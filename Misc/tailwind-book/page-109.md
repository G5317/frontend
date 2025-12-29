It might not be the most ambitious choice, but at least your users will already be used to seeing it.

### Ignore typefaces with less than five weights

This isn’t *always* true, but as a general rule, typefaces that come in a lot of different weights tend to be crafted with more care and attention to detail than typefaces with fewer weights.

Many font directories (*like Google Fonts*) will let you filter by “number of styles”, which is a combination of the available weights as well as the italic variations of those weights.

A great way to limit the number of options you have to choose from is to crank that up to 10+ (*to account for italics*):

```html
<!-- Font Directory Filter Example -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden p-6">
  <div class="flex">
    <!-- Main Content Area -->
    <div class="flex-1 pr-6 border-r border-slate-100">
      <div class="flex space-x-4 mb-6">
        <a href="#" class="text-sm font-medium text-slate-500 hover:text-slate-900">Directory</a>
        <a href="#" class="text-sm font-medium text-slate-500 hover:text-slate-900">Featured</a>
        <a href="#" class="text-sm font-medium text-slate-500 hover:text-slate-900">Articles</a>
        <a href="#" class="text-sm font-medium text-slate-500 hover:text-slate-900">About</a>
      </div>
      
      <div class="grid grid-cols-2 gap-6">
        <div class="border border-slate-200 p-4 rounded h-40 flex flex-col justify-between">
          <div class="text-xl text-slate-700 overflow-hidden text-ellipsis whitespace-nowrap">The quick brown</div>
          <div class="flex justify-between items-end">
            <span class="text-xs font-bold text-slate-900">Acumin Pro</span>
            <div class="w-8 h-4 bg-slate-200 rounded-full"></div>
          </div>
        </div>
        <div class="border border-slate-200 p-4 rounded h-40 flex flex-col justify-between">
          <div class="text-xl text-slate-700 overflow-hidden text-ellipsis">The quick brown fox jumps over the lazy dog</div>
          <div class="flex justify-between items-end">
            <div>
              <div class="text-xs font-bold text-slate-900">Acumin Pro</div>
              <div class="text-[10px] text-slate-500">90 Styles</div>
            </div>
            <div class="w-8 h-4 bg-slate-200 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sidebar Filters -->
    <div class="w-64 pl-6">
      <div class="relative mb-6">
        <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        <input type="text" placeholder="Search" class="w-full pl-9 pr-3 py-2 border border-slate-200 rounded text-sm bg-white">
      </div>

      <div class="space-y-6">
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-2">Classification</label>
          <select class="w-full border border-slate-200 rounded p-2 text-sm bg-white text-slate-700">
            <option>Sans Serif</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-500 mb-2">Languages</label>
          <select class="w-full border border-slate-200 rounded p-2 text-sm bg-white text-slate-700">
            <option>All Languages</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-500 mb-2">Number of styles</label>
          <div class="flex items-center space-x-3">
            <input type="checkbox" checked class="text-blue-500 rounded border-slate-300">
            <div class="flex-1 h-1 bg-blue-100 rounded-full relative">
              <div class="absolute left-0 top-0 h-full bg-blue-500 rounded-full w-full"></div>
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full border-2 border-white shadow-sm"></div>
            </div>
            <span class="text-xs text-slate-500">10+</span>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-500 mb-2">Thickness</label>
          <div class="flex items-center space-x-3">
            <div class="w-4 h-4 border border-slate-300 rounded"></div>
            <div class="flex-1 h-1 bg-slate-200 rounded-full relative">
              <div class="absolute left-1/2 top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-400 rounded-full border-2 border-white shadow-sm"></div>
            </div>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-500 mb-2">Slant</label>
          <div class="flex items-center space-x-3">
            <div class="w-4 h-4 border border-slate-300 rounded"></div>
            <div class="flex-1 h-1 bg-slate-200 rounded-full relative">
              <div class="absolute left-1/2 top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-400 rounded-full border-2 border-white shadow-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

