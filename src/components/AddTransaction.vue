<template>
  <div class="bg-white p-6 rounded-2xl shadow space-y-6">

    <h2 class="text-base font-semibold text-gray-600">
      Add Transaction
    </h2>

    <!-- text -->
    <input
      v-model="text"
      type="text"
      placeholder="Description"
      :class="borderClass(textTouched, text.trim())"
      @blur="textTouched = true"
      class="w-full p-3 rounded-xl border transition"
    />

    <!-- amount -->
    <input
      v-model.number="amount"
      type="number"
      placeholder="Amount"
      :class="borderClass(amountTouched, amount > 0)"
      @blur="amountTouched = true"
      class="w-full p-3 rounded-xl border transition"
    />

    <!-- type -->
    <div class="flex bg-gray-100 rounded-xl p-1 relative">

      <div
        class="absolute top-1 bottom-1 w-1/2 rounded-lg transition-all duration-300"
        :class="type === 'income'
          ? 'left-1 bg-green-500'
          : 'left-1/2 bg-red-500'"
      ></div>

      <button
        @click="type = 'income'"
        class="w-1/2 z-10 py-2 text-sm font-medium cursor-pointer"
        :class="type === 'income' ? 'text-white' : 'text-gray-600'"
      >
        Income
      </button>

      <button
        @click="type = 'expense'"
        class="w-1/2 z-10 py-2 text-sm font-medium cursor-pointer"
        :class="type === 'expense' ? 'text-white' : 'text-gray-600'"
      >
        Expense
      </button>

    </div>

    <!-- submit -->
    <button
      @click="submit"
      class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2.5 rounded-xl cursor-pointer"
    >
      Add Transaction
    </button>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add'])

const text = ref('')
const amount = ref(null)
const type = ref('income')

const textTouched = ref(false)
const amountTouched = ref(false)

/* border logic */
function borderClass(touched, valid) {
  if (!touched) {
    return 'border-gray-300 focus:ring-2 focus:ring-blue-400'
  }

  return valid
    ? 'border-gray-300 focus:ring-2 focus:ring-blue-400'
    : 'border-red-500 focus:ring-2 focus:ring-red-300'
}

/* submit */
function submit() {
  textTouched.value = true
  amountTouched.value = true

  const value = Number(amount.value)
  if (!text.value.trim() || !value || value <= 0) {
    return
  }

  emit('add', {
    text: text.value.trim(),
    amount: value,
    type: type.value
  })

  // reset
  text.value = ''
  amount.value = null
  type.value = 'income'
  textTouched.value = false
  amountTouched.value = false
}
</script>
