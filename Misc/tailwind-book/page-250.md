# Leveling up

Hopefully after reading this book you feel much more confident in your ability to make something look awesome, without relying on a designer. But even though we’ve tried our best to cram in every good idea we could possibly think of, there will always be more out there to learn.

Here are two of the best ways you can continue to hone your skills, and add new tools to your toolbelt.

### Look for decisions you wouldn’t have made

Whenever you stumble across a design you really like, ask yourself:

“*Did the designer do anything here that I never would have thought to do?*”

Maybe it’s the way they inverted the background color on a datepicker:

```html
<!-- Inverted Datepicker Example -->
<div class="max-w-4xl mx-auto bg-slate-100 border border-slate-200 shadow-sm p-12">
  <div class="bg-white shadow-sm rounded-lg border border-slate-200 p-6 flex justify-between items-center relative">
    
    <div class="flex items-center space-x-4">
      <div class="flex items-center bg-white border border-slate-200 rounded p-1 shadow-sm">
        <span class="text-xs font-medium text-slate-700 px-3 py-1">Jul 9, 2018</span>
        <div class="w-px h-4 bg-slate-200 mx-2"></div>
        <span class="text-xs font-medium text-slate-700 px-3 py-1">Jul 19, 2018</span>
      </div>
      <button class="p-2 border border-slate-200 rounded hover:bg-slate-50">
        <svg class="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
      </button>
    </div>

    <!-- Datepicker Dropdown -->
    <div class="absolute top-16 right-auto left-1/2 transform -translate-x-1/2 bg-[#2d3748] rounded-lg shadow-xl p-4 w-64 text-white z-10">
      <div class="flex justify-between items-center mb-4">
        <button class="text-slate-400 hover:text-white"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg></button>
        <span class="font-bold text-sm">July 2018</span>
        <button class="text-slate-400 hover:text-white"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center text-xs mb-2">
        <span class="text-slate-500 font-bold">Mon</span>
        <span class="text-slate-500 font-bold">Tue</span>
        <span class="text-slate-500 font-bold">Wed</span>
        <span class="text-slate-500 font-bold">Thu</span>
        <span class="text-slate-500 font-bold">Fri</span>
        <span class="text-slate-500 font-bold">Sat</span>
        <span class="text-slate-500 font-bold">Sun</span>
      </div>
      <div class="grid grid-cols-7 gap-1 text-center text-sm font-medium">
        <span></span><span></span><span></span><span></span><span></span><span></span><span>1</span>
        <span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>
        <span class="bg-[#4299e1] rounded-full text-white w-7 h-7 flex items-center justify-center mx-auto">9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span>
        <span>16</span><span>17</span><span>18</span><span class="bg-[#4299e1] rounded-full text-white w-7 h-7 flex items-center justify-center mx-auto">19</span><span>20</span><span>21</span><span>22</span>
        <span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29</span>
        <span>30</span><span>31</span>
      </div>
    </div>

    <!-- Underlying Table (Faded) -->
    <div class="w-full absolute top-20 left-0 px-6 opacity-50 pointer-events-none">
      <div class="flex text-xs font-bold text-slate-400 border-b border-slate-200 pb-2 mb-4">
        <span class="w-1/4">DATE</span>
        <span class="w-1/4">DUE DATE</span>
        <span class="w-1/4">AMOUNT</span>
      </div>
      <div class="space-y-4 text-sm text-slate-600">
        <div class="flex"><span class="w-1/4">Jul 9, 2018</span><span class="w-1/4">In 2 days</span><span class="w-1/4 font-bold text-slate-900">$3,200</span></div>
        <div class="flex"><span class="w-1/4">Jul 7, 2018</span><span class="w-1/4">Yesterday</span><span class="w-1/4 font-bold text-slate-900">$1,400</span></div>
        <div class="flex"><span class="w-1/4">Jun 24, 2018</span><span class="w-1/4">16 days ago</span><span class="w-1/4 font-bold text-slate-900">$5,500</span></div>
      </div>
    </div>

  </div>
</div>
```



