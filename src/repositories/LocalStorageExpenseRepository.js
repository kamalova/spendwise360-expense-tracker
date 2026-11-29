import { ExpenseRepository } from './ExpenseRepository.js'
const KEY = 'spendwise360.expenses.v1'
export class LocalStorageExpenseRepository extends ExpenseRepository {
  constructor(storage = globalThis.localStorage) { super(); this.storage = storage }
  async list() {
    try { return JSON.parse(this.storage.getItem(KEY) || '[]') }
    catch { return [] }
  }
  async save(expense) {
    const rows = await this.list()
    const index = rows.findIndex(row => row.id === expense.id)
    if (index >= 0) rows[index] = expense
    else rows.push(expense)
    this.storage.setItem(KEY, JSON.stringify(rows))
    return expense
  }
  async remove(id) {
    const rows = (await this.list()).filter(row => row.id !== id)
    this.storage.setItem(KEY, JSON.stringify(rows))
  }
  async clear() { this.storage.removeItem(KEY) }
}