# Define your shades up front

When you need to create a lighter or darker variation of a color in your palette, don’t get clever using CSS preprocessor functions like “lighten” or “darken” to create shades on the fly. That’s how you end up with 35 *slightly* different blues that all look the same.

Instead, define a fixed set of shades up front that you can choose from as you work.

```html
<!-- Shade System -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-8 flex flex-col space-y-8">
  
  <div class="flex items-center">
    <div class="w-32 text-xs text-slate-500 font-medium">Primary</div>
    <div class="flex space-x-3">
      <div class="w-8 h-8 rounded bg-[#1e3a8a]"></div>
      <div class="w-8 h-8 rounded bg-[#1e40af]"></div>
      <div class="w-8 h-8 rounded bg-[#1d4ed8]"></div>
      <div class="w-8 h-8 rounded bg-[#2563eb]"></div>
      <div class="w-8 h-8 rounded bg-[#3b82f6]"></div>
      <div class="w-8 h-8 rounded bg-[#60a5fa]"></div>
      <div class="w-8 h-8 rounded bg-[#93c5fd]"></div>
      <div class="w-8 h-8 rounded bg-[#bfdbfe]"></div>
      <div class="w-8 h-8 rounded bg-[#dbeafe]"></div>
      <div class="w-8 h-8 rounded bg-[#eff6ff] border border-slate-100"></div>
    </div>
  </div>

  <div class="flex items-center">
    <div class="w-32 text-xs text-slate-500 font-medium">Neutral</div>
    <div class="flex space-x-3">
      <div class="w-8 h-8 rounded bg-[#111827]"></div>
      <div class="w-8 h-8 rounded bg-[#1f2937]"></div>
      <div class="w-8 h-8 rounded bg-[#374151]"></div>
      <div class="w-8 h-8 rounded bg-[#4b5563]"></div>
      <div class="w-8 h-8 rounded bg-[#6b7280]"></div>
      <div class="w-8 h-8 rounded bg-[#9ca3af]"></div>
      <div class="w-8 h-8 rounded bg-[#d1d5db]"></div>
      <div class="w-8 h-8 rounded bg-[#e5e7eb]"></div>
      <div class="w-8 h-8 rounded bg-[#f3f4f6]"></div>
      <div class="w-8 h-8 rounded bg-[#f9fafb] border border-slate-100"></div>
    </div>
  </div>

  <div class="flex items-start">
    <div class="w-32 text-xs text-slate-500 font-medium pt-2">Accents</div>
    <div class="space-y-3">
      <!-- Teal -->
      <div class="flex space-x-3">
        <div class="w-8 h-8 rounded bg-[#134e4a]"></div>
        <div class="w-8 h-8 rounded bg-[#115e59]"></div>
        <div class="w-8 h-8 rounded bg-[#0f766e]"></div>
        <div class="w-8 h-8 rounded bg-[#0d9488]"></div>
        <div class="w-8 h-8 rounded bg-[#14b8a6]"></div>
        <div class="w-8 h-8 rounded bg-[#2dd4bf]"></div>
        <div class="w-8 h-8 rounded bg-[#5eead4]"></div>
        <div class="w-8 h-8 rounded bg-[#99f6e4]"></div>
        <div class="w-8 h-8 rounded bg-[#ccfbf1]"></div>
        <div class="w-8 h-8 rounded bg-[#f0fdfa] border border-slate-100"></div>
      </div>
      <!-- Yellow -->
      <div class="flex space-x-3">
        <div class="w-8 h-8 rounded bg-[#422006]"></div>
        <div class="w-8 h-8 rounded bg-[#713f12]"></div>
        <div class="w-8 h-8 rounded bg-[#854d0e]"></div>
        <div class="w-8 h-8 rounded bg-[#a16207]"></div>
        <div class="w-8 h-8 rounded bg-[#ca8a04]"></div>
        <div class="w-8 h-8 rounded bg-[#eab308]"></div>
        <div class="w-8 h-8 rounded bg-[#facc15]"></div>
        <div class="w-8 h-8 rounded bg-[#fde047]"></div>
        <div class="w-8 h-8 rounded bg-[#fef08a]"></div>
        <div class="w-8 h-8 rounded bg-[#fefce8] border border-slate-100"></div>
      </div>
      <!-- Red -->
      <div class="flex space-x-3">
        <div class="w-8 h-8 rounded bg-[#450a0a]"></div>
        <div class="w-8 h-8 rounded bg-[#7f1d1d]"></div>
        <div class="w-8 h-8 rounded bg-[#991b1b]"></div>
        <div class="w-8 h-8 rounded bg-[#b91c1c]"></div>
        <div class="w-8 h-8 rounded bg-[#dc2626]"></div>
        <div class="w-8 h-8 rounded bg-[#ef4444]"></div>
        <div class="w-8 h-8 rounded bg-[#f87171]"></div>
        <div class="w-8 h-8 rounded bg-[#fca5a5]"></div>
        <div class="w-8 h-8 rounded bg-[#fecaca]"></div>
        <div class="w-8 h-8 rounded bg-[#fef2f2] border border-slate-100"></div>
      </div>
    </div>
  </div>

</div>
```

So how do you put together a palette like this anyways?

### Choose the base color first

Start by picking a *base* color for the scale you want to create — the color in the middle that your lighter and darker shades are based on.

