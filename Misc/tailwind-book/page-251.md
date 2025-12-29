...or the way they positioned a button within a text input instead of on the outside:

```html
<!-- Button Inside Input -->
<div class="max-w-2xl mx-auto bg-[#4b5563] p-12 flex flex-col items-center">
  <h3 class="text-white font-bold text-lg mb-4 self-start pl-8">Join our newsletter</h3>
  
  <div class="bg-white rounded-lg p-2 flex items-center shadow-lg w-full max-w-md">
    <div class="pl-3 pr-2 text-slate-400">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
    </div>
    <input type="email" placeholder="Enter your email address" class="flex-1 border-none focus:ring-0 text-slate-700 placeholder-slate-400 text-sm h-10">
    <button class="bg-[#4a86e8] hover:bg-[#3b76d8] text-white font-bold py-2 px-6 rounded text-sm transition-colors">Join</button>
  </div>
</div>
```

...or something as simple as using two different font colors for a headline:

```html
<!-- Dual Color Headline -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center text-center">
  <div class="w-full max-w-2xl">
    <div class="flex items-center justify-center space-x-2 text-[#1e3a8a] font-bold text-lg mb-12">
      <div class="bg-[#0ea5e9] p-1.5 rounded-lg text-white">
        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clip-rule="evenodd"></path></svg>
      </div>
      <span>ChitChat</span>
    </div>

    <h1 class="text-5xl font-medium tracking-tight text-slate-900 mb-2">
      A better way to speak
    </h1>
    <h1 class="text-5xl font-medium tracking-tight text-[#0ea5e9] mb-8">
      with your customers
    </h1>

    <p class="text-xl text-slate-500 max-w-lg mx-auto leading-relaxed">
      An easy to use chat button on your website that allows you to answer questions from
    </p>
  </div>
</div>
```

Paying attention to these sorts of unintuitive decisions is a great way to discover new ideas that you can apply to your own designs.

### Rebuild your favorite interfaces

The absolute best way to notice the little details that make a design look



