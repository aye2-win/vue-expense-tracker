<template>
  <div class="min-h-screen bg-gray-100 py-10 select-none">
    <div class="max-w-5xl mx-auto px-4 space-y-6">

      <!-- header -->
      <h1 class="text-2xl font-bold text-center">
        Expense Tracker
      </h1>

      <!-- top section -->
      <div class="grid md:grid-cols-3 gap-6">
        <AddTransaction @add="addTransaction" />

        <!-- chart + balance -->
        <div class="md:col-span-2 space-y-2">
          <Chart
            :income="income"
            :expense="expense"
          />

          <Balance
            :total="total"
            :income="income"
            :expense="expense"
          />
        </div>
      </div>

      <!-- transaction list -->
      <TransactionList
        :transactions="transactions"
      />

    </div>
  </div>
</template>

<script setup>

import TransactionList from './components/TransactionList.vue'
import Chart from './components/Chart.vue'
import Balance from './components/Balance.vue'
import AddTransaction from './components/AddTransaction.vue'
import { useTransactions } from './composables/useTransactions'

const {
  transactions,
  total,
  income,
  expense,
  addTransaction
} = useTransactions()
</script>
