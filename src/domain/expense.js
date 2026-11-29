export function validateExpense(input) {
  const errors = {}
  if (!input.title?.trim()) errors.title = 'Add a description.'
  if (!input.category) errors.category = 'Choose a category.'
  if (!input.date || Number.isNaN(Date.parse(input.date))) errors.date = 'Choose a valid date.'
  const amount = Number(input.amount)
  if (!Number.isFinite(amount) || amount <= 0) errors.amount = 'Enter an amount greater than zero.'
  return errors
}
export function normalizeExpense(input) {
  return {
    id: input.id || crypto.randomUUID(),
    title: input.title.trim(),
    category: input.category,
    date: input.date,
    amount: Math.round(Number(input.amount) * 100) / 100,
    notes: (input.notes || '').trim(),
    createdAt: input.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
}
export function monthKey(date) { return date.slice(0, 7) }
export function summarizeExpenses(expenses, month) {
  const filtered = expenses.filter(e => monthKey(e.date) === month)
  const byCategory = filtered.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount)
    return acc
  }, {})
  return {
    total: filtered.reduce((sum, e) => sum + Number(e.amount), 0),
    count: filtered.length,
    byCategory: Object.entries(byCategory).map(([category, amount]) => ({ category, amount: Math.round(amount * 100) / 100 })).sort((a,b) => b.amount-a.amount)
  }
}