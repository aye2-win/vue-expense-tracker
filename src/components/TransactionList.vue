<template>
  <div class="bg-white p-6 rounded-2xl shadow">

    <!-- title -->
    <h2 class="text-sm font-semibold text-gray-500 mb-4">
      Transactions
    </h2>

    <!-- list -->
    <ul v-if="transactions.length" class="space-y-3">

      <li
        v-for="t in transactions"
        :key="t.id"
        class="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 transition relative"
      >

        <!-- left -->
        <div class="flex items-center gap-3">

          <div>
            <p class="font-medium text-sm">
              {{ t.text }}
            </p>

            <p class="text-xs text-gray-400">
              {{ t.category }}
            </p>
          </div>

        </div>

        <!-- right -->
        <div class="flex items-center gap-2">

          <!-- amount -->
          <p
            class="font-medium"
            :class="t.type === 'income' ? 'text-green-500' : 'text-red-500'"
          >
            {{ t.type === 'income' ? '+' : '-' }}${{ t.amount }}
          </p>

          <!-- menu -->
          <div class="relative">

            <button
              @click="toggleMenu(t.id)"
              class="p-1.5 rounded-md hover:bg-gray-100 text-gray-500 transition cursor-pointer"
            >
              <!-- dropdown icon -->
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <circle cx="12" cy="5" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="19" r="2" />
              </svg>
            </button>

            <!-- backdrop -->
            <div
              v-if="openMenuId === t.id"
              class="fixed inset-0 z-40"
              @click="openMenuId = null"
            ></div>

            <!-- dropdown -->
            <div
              v-if="openMenuId === t.id"
              class="absolute right-0 top-full mt-2 w-36 z-50
                     bg-white/95 backdrop-blur-md
                     border border-gray-100
                     rounded-xl shadow-xl
                     overflow-hidden animate-dropdown"
            >

              <button
                class="w-full py-2 text-sm text-blue-500 hover:bg-blue-50 transition cursor-pointer"
              >
                Edit
              </button>

              <button
                class="w-full py-2 text-sm text-red-500 hover:bg-red-50 transition cursor-pointer"
              >
                Delete
              </button>

            </div>

          </div>
        </div>

      </li>
    </ul>

    <!-- empty -->
    <p v-else class="text-gray-400 text-center">
      No transactions yet
    </p>

  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  transactions: {
    type: Array,
    required: true
  }
})

const openMenuId = ref(null)

function toggleMenu(id) {
  openMenuId.value = openMenuId.value === id ? null : id
}
</script>

<style>
@keyframes dropdown {
  from {
    opacity: 0;
    transform: translateY(-6px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-dropdown {
  animation: dropdown 0.15s ease-out;
}
</style>