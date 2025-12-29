To avoid this, whenever you justify text, you should also enable hyphenation:

```html
<!-- Hyphenated Justified Text -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-12">
  <div class="relative">
    <p class="text-sm text-slate-700 leading-relaxed text-justify hyphens-auto">
      I recently set out to implement user registration for a project I’m working on in Elixir/Phoenix. It wasn’t long before I encountered a challenge that I have stumbled upon with every other ORM library: accepting a collection of form inputs and saving it across multiple (related) records in the database.
    </p>
    
    <!-- Improvement Highlight -->
    <div class="absolute bottom-[-40px] left-[60px] text-[10px] font-bold text-slate-900 w-32">
      Gaps between words reduced<br>
      <span class="font-mono font-normal text-slate-500">hyphens: auto;</span>
    </div>
    <div class="absolute bottom-[-10px] left-[70px] w-px h-6 bg-red-300"></div>
    <div class="absolute top-[26px] left-[58px] w-4 h-px bg-red-300"></div> <!-- Placeholder for better gap visualization -->
  </div>
</div>
```

Justified text works best in situations where you’re trying to mimic a print look, perhaps for an online magazine or newspaper. Even then, left aligned text works great too, so it’s really just a matter of preference.

