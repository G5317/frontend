# You need more colors than you think

Ever used one of those color palette generators where you pick a starting color, tweak some options, and are then bestowed the five perfect colors you should use to build your website?

```html
<!-- Five Color Palette -->
<div class="flex h-24 max-w-2xl mx-auto rounded-lg overflow-hidden shadow-sm mb-12">
  <div class="flex-1 bg-[#173F5F] flex items-center justify-center text-xs font-bold text-white/80 font-mono">#173F5F</div>
  <div class="flex-1 bg-[#20639B] flex items-center justify-center text-xs font-bold text-white/80 font-mono">#20639B</div>
  <div class="flex-1 bg-[#3CAEA3] flex items-center justify-center text-xs font-bold text-slate-900/60 font-mono">#3CAEA3</div>
  <div class="flex-1 bg-[#F6D55C] flex items-center justify-center text-xs font-bold text-slate-900/60 font-mono">#F6D55C</div>
  <div class="flex-1 bg-[#ED553B] flex items-center justify-center text-xs font-bold text-slate-900/60 font-mono">#ED553B</div>
</div>
```

This calculated approach to picking the perfect color scheme is extremely seductive, but it’s not very useful unless you want your site to look like this:

```html
<!-- Ugly Five Color UI -->
<div class="max-w-3xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-[#F6D55C] w-full max-w-2xl rounded-lg shadow-lg overflow-hidden flex h-[450px]">
    
    <!-- Sidebar -->
    <div class="w-64 bg-[#20639B] flex flex-col text-white">
      <div class="p-4 border-b border-[#173F5F] flex items-center justify-between">
        <div class="font-bold text-sm">Bowen Group ▾</div>
        <svg class="w-4 h-4 text-[#F6D55C]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
      </div>
      <div class="p-4 text-xs">
        <div class="flex items-center text-[#3CAEA3] mb-6">
          <div class="w-2 h-2 rounded-full bg-[#3CAEA3] mr-2"></div>
          Danial Bowen
        </div>
        
        <div class="space-y-3 mb-8">
          <div class="flex items-center font-medium opacity-100">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
            Inbox
          </div>
          <div class="flex items-center font-medium opacity-70">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
            Starred
          </div>
        </div>

        <div class="text-[10px] font-bold text-[#F6D55C] uppercase mb-2 opacity-70">Channels</div>
        <div class="space-y-0.5">
          <div class="bg-[#173F5F] -mx-4 px-4 py-1.5 font-medium border-l-4 border-[#3CAEA3]">Design</div>
          <div class="py-1.5 font-medium opacity-70">Engineering</div>
          <div class="py-1.5 font-medium opacity-70">Marketing</div>
          <div class="py-1.5 font-medium opacity-70">Support</div>
          <div class="py-1.5 font-medium opacity-70">Sales</div>
        </div>
        
        <div class="mt-4 flex items-center font-medium opacity-70">
          <svg class="w-3 h-3 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          New Channel
        </div>
      </div>
      
      <div class="mt-auto p-4 border-t border-[#173F5F] flex items-center text-xs font-medium text-[#F6D55C]">
        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path></svg>
        Archived Channels
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col">
      <!-- Header -->
      <div class="h-14 border-b border-[#ED553B]/20 flex items-center justify-between px-4 text-[#173F5F]">
        <h2 class="font-bold">Design</h2>
        <div class="flex space-x-3 text-[#20639B]">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </div>
      </div>

      <!-- Messages -->
      <div class="flex-1 overflow-y-auto p-4">
        
        <!-- Alert -->
        <div class="bg-[#ED553B] text-white p-3 rounded mb-4 flex items-start text-xs shadow-sm">
          <div class="bg-[#F6D55C] rounded-full w-5 h-5 flex items-center justify-center text-[#ED553B] font-bold mr-3 shrink-0">!</div>
          <div>
            <div class="font-bold">Oops!</div>
            <div class="opacity-90">Sorry, there seems to be a problem with your connection.</div>
          </div>
        </div>

        <!-- Message 1 -->
        <div class="flex space-x-3 mb-6 group">
          <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Sarah" class="w-9 h-9 rounded-full">
          <div>
            <div class="flex items-baseline mb-0.5">
              <span class="text-sm font-bold text-[#173F5F] mr-2">Sarah Porter</span>
              <span class="text-[10px] text-[#20639B]">12:48 PM</span>
            </div>
            <p class="text-xs text-[#173F5F] leading-relaxed">No problem! They are a bit messy at the moment. I'm just going to tidy them up a bit. I'll upload them shortly.</p>
          </div>
        </div>

        <!-- Message 2 -->
        <div class="flex space-x-3 mb-6 group">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Samantha" class="w-9 h-9 rounded-full">
          <div>
            <div class="flex items-baseline mb-0.5">
              <span class="text-sm font-bold text-[#173F5F] mr-2">Samantha Ramos</span>
              <span class="text-[10px] text-[#20639B]">12:52 PM</span>
            </div>
            <p class="text-xs text-[#173F5F] leading-relaxed">Did anyone take a photo of the drawings we made on the whiteboard? I'd like made a high fidelity version of that concept.</p>
          </div>
        </div>

        <!-- Message 3 -->
        <div class="flex space-x-3 mb-6 group">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="Tiffany" class="w-9 h-9 rounded-full">
          <div>
            <div class="flex items-baseline mb-0.5">
              <span class="text-sm font-bold text-[#173F5F] mr-2">Tiffany Myers</span>
              <span class="text-[10px] text-[#20639B]">12:51 PM</span>
            </div>
            <p class="text-xs text-[#173F5F] leading-relaxed">
              <span class="text-[#20639B]">@samantharamos</span> yep! I put a few photos in the shared folder. Let me know if you have any questions :)
            </p>
          </div>
        </div>

      </div>

      <!-- Input -->
      <div class="p-4 pt-0">
        <div class="bg-[#20639B] rounded flex items-center p-2 text-xs text-white/80">
          <span class="flex-1">Type your message</span>
          <div class="flex space-x-2 text-[#F6D55C]">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"></path></svg>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

