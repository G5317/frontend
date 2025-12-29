### Primary color(s)

Most sites need one, *maybe* two colors that are used for primary actions, active navigation elements, etc. These are the colors that determine the overall look of a site — the ones that make you think of Facebook as “blue”.

Just like with greys, you need a variety *(5-10)* of lighter and darker shades to choose from.

```html
<!-- Primary Color Palette -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 pb-12 flex flex-col items-center">
  
  <div class="flex space-x-2 mb-8">
    <div class="w-12 h-8 rounded bg-[#1e3a8a] relative"></div>
    <div class="w-12 h-8 rounded bg-[#1d4ed8] relative"></div>
    <div class="w-12 h-8 rounded bg-[#2563eb] relative"></div>
    <div class="w-12 h-8 rounded bg-[#3b82f6] relative">
      <!-- Connection Line (Simulated) -->
      <div class="absolute bottom-0 left-1/2 w-px h-8 bg-red-300 translate-y-full"></div>
    </div>
    <div class="w-12 h-8 rounded bg-[#60a5fa] relative"></div>
    <div class="w-12 h-8 rounded bg-[#93c5fd] relative"></div>
    <div class="w-12 h-8 rounded bg-[#eff6ff] relative border border-slate-200"></div>
  </div>

  <div class="bg-white border border-slate-200 shadow-sm rounded-lg w-full max-w-lg overflow-hidden relative">
    <div class="h-1 bg-[#3b82f6]"></div> <!-- Top border uses primary -->
    <div class="p-6">
      <div class="flex justify-between items-center">
        <div class="flex items-center space-x-4">
          <div class="w-8 h-8 rounded-full bg-[#3b82f6] flex items-center justify-center text-white">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </div>
          <div class="w-8 h-8 rounded-full bg-[#eff6ff] flex items-center justify-center text-[#1d4ed8]">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Avatar" class="w-8 h-8 rounded-full border-2 border-[#3b82f6]">
      </div>

      <div class="mt-8 flex items-center">
        <div class="bg-white border border-[#bfdbfe] shadow-sm rounded px-3 py-1 text-xs font-medium text-[#1e3a8a] relative -top-2">Billing Information</div>
        <div class="flex-1 border-t-2 border-[#bfdbfe] mx-4 relative">
          <div class="absolute -top-1.5 left-0 w-3 h-3 rounded-full bg-[#3b82f6] border-2 border-white"></div>
          <div class="absolute -top-1.5 left-1/3 w-3 h-3 rounded-full bg-[#3b82f6] border-2 border-white"></div>
          <div class="absolute -top-1.5 left-2/3 w-3 h-3 rounded-full bg-white border-2 border-[#3b82f6]">
             <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#3b82f6] rounded-full"></div>
          </div>
          <div class="absolute -top-1.5 right-0 w-3 h-3 rounded-full bg-white border-2 border-[#d1d5db]"></div>
        </div>
      </div>

      <div class="mt-8 flex justify-end">
        <button class="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs font-bold py-2 px-4 rounded shadow-sm flex items-center">
          Continue <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    </div>
  </div>
</div>
```

Ultra-light shades can be useful as a tinted background for things like alerts, while darker shades work great for text.

### Accent colors

On top of primary colors, every site needs a few *accent* colors for communicating different things to the user.

For example, you might want to use an eye-grabbing color like yellow, pink, or teal to highlight a new feature:

```html
<!-- Accent Color Example -->
<div class="max-w-2xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-8 pb-12 flex flex-col items-center">
  
  <div class="bg-white rounded-lg shadow-sm p-4 flex items-center space-x-8 text-sm text-slate-500 font-medium mb-8">
    <div class="flex items-center space-x-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
      <span>Dashboard</span>
    </div>
    <div class="flex items-center space-x-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg>
      <span>Orders</span>
    </div>
    <div class="flex items-center space-x-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
      <span>Products</span>
    </div>
    <div class="flex items-center space-x-2 text-slate-900 font-bold">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z"></path></svg>
      <span>Discounts</span>
      <span class="bg-[#99f6e4] text-[#115e59] text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ml-1">NEW</span>
    </div>
  </div>

  <div class="flex space-x-2">
    <div class="w-10 h-10 rounded bg-[#134e4a]"></div>
    <div class="w-10 h-10 rounded bg-[#115e59]"></div>
    <div class="w-10 h-10 rounded bg-[#2dd4bf]"></div>
    <div class="w-10 h-10 rounded bg-[#5eead4]"></div>
    <div class="w-10 h-10 rounded bg-[#99f6e4]"></div>
    <div class="w-10 h-10 rounded bg-[#ccfbf1]"></div>
    <div class="w-10 h-10 rounded bg-[#f0fdfa] border border-slate-100"></div>
  </div>

</div>
```

