<template>
  <div class="bg-white p-6 rounded-2xl shadow text-center">
    <p class="text-xl text-gray-500 m-2">Total Balance</p>

    <p class="text-xl font-bold">
      ${{ format(total) }}
    </p>

    <div class="flex justify-between text-sm">
      <span class="text-green-500">
        Income: ${{ format(income) }}
      </span>

      <span class="text-red-500">
        Expense: ${{ format(expense) }}
      </span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  total: { type: Number, default: 0 },
  income: { type: Number, default: 0 },
  expense: { type: Number, default: 0 }
})

// format numbers (important for real apps)
function format(value) {
  return value.toLocaleString()
}
</script>
