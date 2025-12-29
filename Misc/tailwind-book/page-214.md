# Beware user-uploaded content

When you’re depending on user-uploaded images, you don’t have the luxury of fine-tuning contrast, carefully adjusting colors, or cropping the perfect frame.

While you’ll always be at your users’ mercy to some extent, there *are* a few things you can do to make sure their content doesn’t completely undermine your design.

### Control the shape and size

Displaying user-uploaded images at their intrinsic aspect ratio can really throw off a layout, especially if there are a lot of images on the screen at once.

```html
<!-- Intrinsic Aspect Ratio Grid (Messy) -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12">
  <div class="grid grid-cols-4 gap-6 items-start">
    
    <!-- Item 1 -->
    <div class="bg-white rounded shadow-sm overflow-hidden">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Pleasing backyard barbecue...</h3>
        <p class="text-[10px] text-slate-500">By Hank Douglas</p>
      </div>
    </div>

    <!-- Item 2 -->
    <div class="bg-white rounded shadow-sm overflow-hidden mt-12">
      <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Burger" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">All-American Cheese Burger</h3>
        <div class="flex text-yellow-400 text-[10px] mb-2">★★★★★</div>
        <p class="text-[10px] text-slate-500 leading-snug mb-2">The All-American Cheeseburger has certain...</p>
        <p class="text-[10px] text-slate-400">By Kevin Francis</p>
      </div>
    </div>

    <!-- Item 3 -->
    <div class="bg-white rounded shadow-sm overflow-hidden -mt-8">
      <img src="https://images.unsplash.com/photo-1619250907577-c335e3a7934e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Sandwich" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Southern Fried Chicken Sandwich</h3>
        <div class="flex text-yellow-400 text-[10px] mb-2">★★★★☆</div>
        <p class="text-[10px] text-slate-500 leading-snug mb-2">Try our quick and easy buttermilk chicken...</p>
        <p class="text-[10px] text-slate-400">By Nicholas Denver</p>
      </div>
    </div>

    <!-- Item 4 -->
    <div class="bg-white rounded shadow-sm overflow-hidden mt-4">
      <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Mushroom Burger" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Vegan Mushroom Bean Burger</h3>
        <div class="flex text-yellow-400 text-[10px] mb-2">★★★★☆</div>
        <p class="text-[10px] text-slate-500 leading-snug mb-2">Mushrooms are surprisingly similar in taste and texture...</p>
        <p class="text-[10px] text-slate-400">By Lily Hart</p>
      </div>
    </div>

    <!-- Row 2 (Simulated Masonry Chaos) -->
    <!-- Item 5 -->
    <div class="bg-white rounded shadow-sm overflow-hidden">
      <img src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Burger" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Helen's Healthy Beef Burger</h3>
        <div class="flex text-yellow-400 text-[10px] mb-2">★★★★☆</div>
        <p class="text-[10px] text-slate-500 leading-snug mb-2">This burger is not only good for you, but it's actually quite...</p>
        <p class="text-[10px] text-slate-400">By Helen Pearson</p>
      </div>
    </div>

    <!-- Item 6 -->
    <div class="bg-white rounded shadow-sm overflow-hidden">
      <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Double Burger" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Ultimate Double-Decker Burger</h3>
      </div>
    </div>

    <!-- Item 7 -->
    <div class="bg-white rounded shadow-sm overflow-hidden">
      <img src="https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Cheese Burger" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Homemade Cheese Fatburger</h3>
        <div class="flex text-yellow-400 text-[10px] mb-2">★★★★☆</div>
        <p class="text-[10px] text-slate-500 leading-snug mb-2">Is there such thing as too much beef? If you think the answer...</p>
        <p class="text-[10px] text-slate-400">By Stefan Hagon</p>
      </div>
    </div>

    <!-- Item 8 -->
    <div class="bg-white rounded shadow-sm overflow-hidden">
      <img src="https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" alt="Messy Burger" class="w-full">
      <div class="p-4">
        <h3 class="font-bold text-slate-900 text-xs mb-1">Green Tomato Messy Burger</h3>
        <div class="flex text-yellow-400 text-[10px] mb-2">★★★☆☆</div>
        <p class="text-[10px] text-slate-500 leading-snug mb-2">Green Tomatoes on a burger? What is this nonsense...</p>
      </div>
    </div>

  </div>
</div>
```

