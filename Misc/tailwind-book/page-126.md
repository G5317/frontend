# Not every link needs a color

When you’re including a link in a block of otherwise non-link text, it’s important to make sure that the link stands out and looks clickable.

```html
<!-- Text Link Example -->
<div class="max-w-2xl mx-auto bg-white border border-slate-200 shadow-sm p-12">
  <p class="text-sm text-slate-600 leading-relaxed mb-4">
    Nothing quite compares to greenfield software development. The canvas is blank and you finally have the opportunity to do it “<a href="#" class="text-blue-600 hover:underline">The Right Way</a>” from the ground up. If you’ve been building web apps for a while, you’ve undoubtedly found yourself working with technologies that you’d never use again, given the luxury of a blank canvas. And if you follow the open source world, there’s probably a brand-spanking-new <a href="#" class="text-blue-600 hover:underline">boutique framework</a> you’ve been itching to take for a spin.
  </p>
  <p class="text-sm text-slate-600 leading-relaxed">
    With all the excitement of a blank canvas comes an equal amount of anxiety. You know you are one ill-advised choice away from being stuck with the “imperfect” tech stack. You have a hunch about what you want to use, but being the dutiful
  </p>
</div>
```

But when you’re designing an interface where almost everything is a link, using a treatment designed to make links “pop” in paragraph text can be really overbearing.

```html
<!-- Bad Example: Overbearing Links -->
<div class="flex space-x-6 overflow-hidden max-w-4xl mx-auto p-8">
  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Violinist" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">5:45</span>
    </div>
    <h3 class="text-xs font-bold mb-1"><a href="#" class="text-blue-600">Violinist stuns pedestrians with an electrifying...</a></h3>
    <a href="#" class="text-[10px] text-blue-600 block mb-1">Sophie Price</a>
    <div class="text-[10px] text-slate-500">12K views • 8 months ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1516961642265-531546e84af2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Glass blowing" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">3:30</span>
    </div>
    <h3 class="text-xs font-bold mb-1"><a href="#" class="text-blue-600">Artisan glass blowing artist makes incredible creations</a></h3>
    <a href="#" class="text-[10px] text-blue-600 block mb-1">Museum of Glass</a>
    <div class="text-[10px] text-slate-500">756K views • 2 years ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Baking bread" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">8:21</span>
    </div>
    <h3 class="text-xs font-bold mb-1"><a href="#" class="text-blue-600">How to make a perfect loaf of bread from scratch</a></h3>
    <a href="#" class="text-[10px] text-blue-600 block mb-1">Bread Masters</a>
    <div class="text-[10px] text-slate-500">3M views • 4 months ago</div>
  </div>

  <div class="w-64 flex-shrink-0">
    <div class="relative mb-3">
      <img src="https://images.unsplash.com/photo-1519861531473-920026393112?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Basketball" class="w-full h-36 object-cover rounded-lg">
      <span class="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-[10px] font-bold px-1 rounded">14:02</span>
    </div>
    <h3 class="text-xs font-bold mb-1"><a href="#" class="text-blue-600">Man makes 100 free throws not missing a single one</a></h3>
    <a href="#" class="text-[10px] text-blue-600 block mb-1">Free Throw God</a>
    <div class="text-[10px] text-slate-500">104K views • 1 month ago</div>
  </div>
</div>
```

