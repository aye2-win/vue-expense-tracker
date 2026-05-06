<template>
  <div class="min-h-screen bg-gray-100 py-10 select-none">
    <div class="max-w-5xl mx-auto px-4 space-y-6">

      <!-- header -->
      <h1 class="text-2xl font-bold text-center">
        Expense Tracker
      </h1>

      <!-- transaction list -->
      <TransactionList
        :transactions="transactions"
      />

    </div>
  </div>
</template>

<script setup>
import TransactionList from './components/TransactionList.vue'
import { useTransactions } from './composables/useTransactions'

const { transactions } = useTransactions()
</script>
