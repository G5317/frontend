When you imagine a table, you probably think of columns that each contain one specific piece of data:

```html
<!-- Boring Table -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white rounded-lg shadow-sm overflow-hidden w-full">
    <table class="w-full text-xs text-left">
      <thead class="bg-[#f8fafc] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
        <tr>
          <th class="px-6 py-3">Name</th>
          <th class="px-6 py-3">Role</th>
          <th class="px-6 py-3">Policy</th>
          <th class="px-6 py-3">Policy Type</th>
          <th class="px-6 py-3">Location</th>
          <th class="px-6 py-3">Status</th>
          <th class="px-6 py-3"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 text-slate-700">
        <tr>
          <td class="px-6 py-4 font-medium text-slate-900">Molly Sanders</td>
          <td class="px-6 py-4">VP of Sales</td>
          <td class="px-6 py-4 font-bold text-slate-900">$20,000</td>
          <td class="px-6 py-4">All-inclusive Policy</td>
          <td class="px-6 py-4">Denver, CO</td>
          <td class="px-6 py-4 text-green-600 font-medium">Approved</td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
        <tr>
          <td class="px-6 py-4 font-medium text-slate-900">Michael Roberts</td>
          <td class="px-6 py-4">Advisory Board</td>
          <td class="px-6 py-4 font-bold text-slate-900">$5,000</td>
          <td class="px-6 py-4">Basic Policy</td>
          <td class="px-6 py-4">New York, NY</td>
          <td class="px-6 py-4 text-green-600 font-medium">Approved</td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
        <tr>
          <td class="px-6 py-4 font-medium text-slate-900">Devin Childs</td>
          <td class="px-6 py-4">Marketing Manager</td>
          <td class="px-6 py-4 font-bold text-slate-900">$5,000</td>
          <td class="px-6 py-4">Basic Policy</td>
          <td class="px-6 py-4">Chicago, IL</td>
          <td class="px-6 py-4 text-yellow-600 font-medium">Awaiting Approval</td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

Tables don’t *have* to work this way, though — if a column doesn’t need to be sortable, there’s no reason you can’t combine it with a related column and introduce some interesting hierarchy:

```html
<!-- Rich Table -->
<div class="max-w-4xl mx-auto bg-slate-50 border border-slate-200 shadow-sm p-12 flex justify-center">
  <div class="bg-white rounded-lg shadow-sm overflow-hidden w-full">
    <table class="w-full text-left">
      <thead class="bg-[#f8fafc] text-[10px] text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
        <tr>
          <th class="px-6 py-3">Name</th>
          <th class="px-6 py-3">Policy</th>
          <th class="px-6 py-3">Location</th>
          <th class="px-6 py-3">Status</th>
          <th class="px-6 py-3"></th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100 text-sm">
        <tr>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">Molly Sanders</div>
            <div class="text-xs text-slate-500">VP of Sales</div>
          </td>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">$20,000</div>
            <div class="text-xs text-slate-500">All-inclusive Policy</div>
          </td>
          <td class="px-6 py-4 text-slate-600">Denver, CO</td>
          <td class="px-6 py-4 text-green-600 font-medium">Approved</td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
        <tr>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">Michael Roberts</div>
            <div class="text-xs text-slate-500">Advisory Board</div>
          </td>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">$5,000</div>
            <div class="text-xs text-slate-500">Basic Policy</div>
          </td>
          <td class="px-6 py-4 text-slate-600">New York, NY</td>
          <td class="px-6 py-4 text-green-600 font-medium">Approved</td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
        <tr>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">Devin Childs</div>
            <div class="text-xs text-slate-500">Marketing Manager</div>
          </td>
          <td class="px-6 py-4">
            <div class="font-bold text-slate-900">$5,000</div>
            <div class="text-xs text-slate-500">Basic Policy</div>
          </td>
          <td class="px-6 py-4 text-slate-600">Chicago, IL</td>
          <td class="px-6 py-4 text-yellow-600 font-medium">Awaiting Approval</td>
          <td class="px-6 py-4 text-slate-400 font-bold tracking-widest text-right">•••</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
```

