# Think outside the box

Most people have a lot of preconceived notions about how certain components are supposed to look. But just because we’ve been conditioned to believe that there’s only one way to design a particular component, doesn’t mean it’s true.

For example, picture a dropdown menu. You’re probably picturing a white box with a bit of a drop shadow and a list of links stacked inside of it:

```html
<!-- Traditional Dropdown -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center h-96">
  <div class="relative">
    <div class="flex space-x-8 text-sm font-bold text-[#1e3a8a] mb-2">
      <span class="text-[#0284c7]">Features</span>
      <span>Pricing</span>
      <span>Company</span>
    </div>
    
    <div class="absolute top-8 left-0 w-48 bg-white rounded-lg shadow-lg border border-slate-100 z-10">
      <div class="py-2">
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Engagement</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Notifications</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Funnel</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Forcasting</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Automations</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Control Center</a>
      </div>
      <div class="border-t border-slate-100 py-2">
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Documentation</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Full API Reference</a>
        <a href="#" class="block px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Open Source</a>
      </div>
    </div>
  </div>
</div>
```

