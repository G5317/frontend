### Right-align numbers

If you’re designing a table that includes numbers, right-align them.

```html
<!-- Number Alignment -->
<div class="max-w-4xl mx-auto flex space-x-12 p-8 bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden">
  
  <!-- Bad: Left-aligned Numbers -->
  <div class="w-1/2">
    <table class="w-full text-xs">
      <thead class="text-slate-500 border-b border-slate-200">
        <tr>
          <th class="py-2 text-left font-bold w-16">SYMBOL</th>
          <th class="py-2 text-left font-bold">PRICE</th>
          <th class="py-2 text-left font-bold">CHG</th>
          <th class="py-2 text-left font-bold">MKT CAP</th>
        </tr>
      </thead>
      <tbody class="text-slate-700 divide-y divide-slate-100">
        <tr>
          <td class="py-3">APPL</td>
          <td class="py-3">$174.72</td>
          <td class="py-3">-1.97</td>
          <td class="py-3">1.007T</td>
        </tr>
        <tr>
          <td class="py-3">GOOGL</td>
          <td class="py-3">$1,068.73</td>
          <td class="py-3">+17.91</td>
          <td class="py-3">874.4B</td>
        </tr>
        <tr>
          <td class="py-3">AMZN</td>
          <td class="py-3">$1,699.19</td>
          <td class="py-3">+30.79</td>
          <td class="py-3">830.9B</td>
        </tr>
        <tr>
          <td class="py-3">MSFT</td>
          <td class="py-3">$1,699.19</td>
          <td class="py-3">+0.67</td>
          <td class="py-3">838.2B</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Good: Right-aligned Numbers -->
  <div class="w-1/2">
    <table class="w-full text-xs">
      <thead class="text-slate-500 border-b border-slate-200">
        <tr>
          <th class="py-2 text-left font-bold w-16">SYMBOL</th>
          <th class="py-2 text-right font-bold">PRICE</th>
          <th class="py-2 text-right font-bold">CHG</th>
          <th class="py-2 text-right font-bold">MKT CAP</th>
        </tr>
      </thead>
      <tbody class="text-slate-700 divide-y divide-slate-100">
        <tr>
          <td class="py-3">APPL</td>
          <td class="py-3 text-right">$174.72</td>
          <td class="py-3 text-right">-1.97</td>
          <td class="py-3 text-right">1.007T</td>
        </tr>
        <tr>
          <td class="py-3">GOOGL</td>
          <td class="py-3 text-right">$1,068.73</td>
          <td class="py-3 text-right">+17.91</td>
          <td class="py-3 text-right">874.4B</td>
        </tr>
        <tr>
          <td class="py-3">AMZN</td>
          <td class="py-3 text-right">$1,699.19</td>
          <td class="py-3 text-right">+30.79</td>
          <td class="py-3 text-right">830.9B</td>
        </tr>
        <tr>
          <td class="py-3">MSFT</td>
          <td class="py-3 text-right">$1,699.19</td>
          <td class="py-3 text-right">+0.67</td>
          <td class="py-3 text-right">838.2B</td>
        </tr>
      </tbody>
    </table>
  </div>

</div>
```

When the decimal in a list of numbers is always in the same place, they’re a lot easier to compare at a glance.

### Hyphenate justified text

Justified text looks great in print and can work well on the web when you’re going for a more formal look, but without special care, it can create a lot of awkward gaps between words:

```html
<!-- Justified Text Gaps -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-12">
  <div class="relative">
    <p class="text-sm text-slate-700 leading-relaxed text-justify">
      I recently set out to implement user registration for a project I’m working on in Elixir/Phoenix. It wasn’t long before I encountered a challenge that I have stumbled upon with every other ORM library: accepting a collection of form inputs and saving it across multiple (related) records in the database.
    </p>
    
    <!-- Gap Highlighting (Simulated) -->
    <div class="absolute top-[26px] left-[58px] w-4 h-4 border-b-2 border-red-400"></div>
    <div class="absolute bottom-[-40px] left-[60px] text-[10px] font-bold text-slate-900 w-32">
      Awkward gaps between words<br>
      <span class="font-mono font-normal text-slate-500">hyphens: none;</span>
    </div>
    <div class="absolute bottom-[-10px] left-[70px] w-px h-6 bg-red-300"></div>
  </div>
</div>
```

