You code it all up and deploy it to production. But when an excited user clicks the new item in the nav, they see this:

```html
<!-- Empty State (Bad) -->
<div class="flex justify-center p-12 bg-white">
  <div class="w-[375px] h-[400px] bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden relative">
    <div class="h-6 bg-white w-full absolute top-0 z-20"></div>
    
    <div class="p-4 pt-12 h-full">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-xl font-bold text-slate-900">Contacts</h1>
        <button class="text-purple-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
        </button>
      </div>

      <div class="flex items-center justify-center h-64 text-slate-500 text-sm">
        No contacts found.
      </div>
    </div>
  </div>
</div>
```

If you’re designing something that depends on user-generated content, the empty state should be a priority, not an afterthought.

Try incorporating an image or illustration to grab the user’s attention, and emphasizing the call-to-action to encourage them to take the next step:

```html
<!-- Empty State (Good) -->
<div class="flex justify-center p-12 bg-white">
  <div class="w-[375px] h-[400px] bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden relative">
    <div class="h-6 bg-white w-full absolute top-0 z-20"></div>
    
    <div class="p-4 pt-12 h-full">
      <div class="flex justify-between items-center mb-6">
        <h1 class="text-xl font-bold text-slate-900">Contacts</h1>
        <button class="text-purple-600">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
        </button>
      </div>

      <div class="flex flex-col items-center justify-center h-64 text-center">
        <div class="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-4">
          <div class="w-12 h-12 bg-[#6366f1] rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>
          </div>
        </div>
        <p class="text-slate-500 text-sm mb-6">Add a new contact and start messaging.</p>
        <button class="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold py-2 px-4 rounded shadow-sm text-sm flex items-center">
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Add contact
        </button>
      </div>
    </div>
  </div>
</div>
```

