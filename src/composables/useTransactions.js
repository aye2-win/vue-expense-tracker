import { ref, computed } from 'vue'
import data from '../data/data.json'

export function useTransactions() {
    const transactions = ref([...data])

    // add transaction
    function addTransaction(payload) {
        transactions.value.push({
            id: Date.now(),
            ...payload
        })
    }

    // income total
    const income = computed(() =>
        transactions.value
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + Number(t.amount || 0), 0)
    )

    // expense total
    const expense = computed(() =>
        transactions.value
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + Number(t.amount || 0), 0)
    )

    // total balance
    const total = computed(() => income.value - expense.value)

    return {
        transactions,
        income,
        expense,
        total,
        addTransaction
    }
}