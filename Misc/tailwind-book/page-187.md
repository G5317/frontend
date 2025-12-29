```html
<!-- Direct Light Shadow Illustration -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white items-center">
  
  <div class="w-1/2 flex justify-center">
    <div class="bg-white rounded-lg p-6 w-64 shadow-xl" style="box-shadow: 0 10px 20px hsla(0,0%,0%,.15);">
      <div class="flex items-center space-x-4">
        <div class="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm">ChitChat</h3>
          <p class="text-xs text-slate-500">You have a new message</p>
        </div>
      </div>
    </div>
  </div>

  <div class="w-1/2 relative h-48 rounded-lg overflow-hidden">
    <img src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Plant Shadow" class="w-full h-full object-cover">
    <div class="absolute bottom-0 left-0 w-full text-center pb-2">
      <!-- Connection Lines Simulated -->
      <div class="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 w-px h-8 bg-red-300"></div>
      <div class="absolute bottom-[-20px] left-[-200px] w-[400px] h-px bg-red-300"></div>
      <div class="absolute bottom-[-20px] left-[-200px] h-8 w-px bg-red-300"></div>
      <div class="absolute bottom-[-20px] right-[-200px] h-8 w-px bg-red-300"></div>
    </div>
  </div>

</div>
<div class="text-center text-xs text-slate-500 mt-4">Cast by direct light</div>
```

The second shadow is tighter and darker, with less of a vertical offset and a smaller blur radius. It simulates the shadow cast *underneath* an object where even ambient light has a hard time reaching.

```html
<!-- Ambient Light Shadow Illustration -->
<div class="flex space-x-8 max-w-4xl mx-auto p-12 bg-white items-center mt-12">
  
  <div class="w-1/2 flex justify-center">
    <div class="bg-white rounded-lg p-6 w-64 shadow-sm" style="box-shadow: 0 3px 6px hsla(0,0%,0%,.1);">
      <div class="flex items-center space-x-4">
        <div class="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white">
          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
        </div>
        <div>
          <h3 class="font-bold text-slate-900 text-sm">ChitChat</h3>
          <p class="text-xs text-slate-500">You have a new message</p>
        </div>
      </div>
    </div>
  </div>

  <div class="w-1/2 relative h-48 rounded-lg overflow-hidden">
    <img src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" alt="Plant Shadow" class="w-full h-full object-cover">
  </div>

</div>
<div class="text-center text-xs text-slate-500 mt-4">Cast by ambient light</div>
```

Using two shadows like this gives you a lot more control than you’d get with a single shadow — you can keep the larger shadow nice and subtle while still

