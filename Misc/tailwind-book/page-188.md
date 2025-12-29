making the shadow closer the element’s edges nice and defined.

```html
<!-- Combined Shadow Breakdown -->
<div class="space-y-8 max-w-lg mx-auto p-12 bg-white border border-slate-200 shadow-sm">
  
  <div>
    <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Cast by direct light</h3>
    <div class="bg-white rounded-lg p-6 flex items-center shadow-lg" style="box-shadow: 0 10px 20px hsla(0,0%,0%,.15);">
      <div class="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white mr-4">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
      </div>
      <div>
        <h3 class="font-bold text-slate-900 text-sm">ChitChat</h3>
        <p class="text-xs text-slate-500">You have a new message</p>
      </div>
    </div>
  </div>

  <div>
    <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Cast by ambient light</h3>
    <div class="bg-white rounded-lg p-6 flex items-center shadow-sm" style="box-shadow: 0 3px 6px hsla(0,0%,0%,.1);">
      <div class="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white mr-4">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
      </div>
      <div>
        <h3 class="font-bold text-slate-900 text-sm">ChitChat</h3>
        <p class="text-xs text-slate-500">You have a new message</p>
      </div>
    </div>
  </div>

  <div>
    <h3 class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Combined</h3>
    <div class="bg-white rounded-lg p-6 flex items-center shadow-lg" style="box-shadow: 0 10px 20px hsla(0,0%,0%,.15), 0 3px 6px hsla(0,0%,0%,.1);">
      <div class="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white mr-4">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
      </div>
      <div>
        <h3 class="font-bold text-slate-900 text-sm">ChitChat</h3>
        <p class="text-xs text-slate-500">You have a new message</p>
      </div>
    </div>
  </div>

</div>
```

### Accounting for elevation

As an object gets further away from a surface, the small, dark shadow created by a lack of ambient light slowly disappears (*go ahead, try it out with something on your desk*).

