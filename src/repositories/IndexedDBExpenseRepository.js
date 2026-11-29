import { openDB } from 'idb'
import { ExpenseRepository } from './ExpenseRepository.js'
const DB_NAME = 'spendwise360'
const STORE = 'expenses'
export class IndexedDBExpenseRepository extends ExpenseRepository {
  constructor() { super(); this.dbPromise = null }
  db() {
    if (!this.dbPromise) this.dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) { if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' }) }
    })
    return this.dbPromise
  }
  async list() { return (await this.db()).getAll(STORE) }
  async save(expense) { await (await this.db()).put(STORE, expense); return expense }
  async remove(id) { await (await this.db()).delete(STORE, id) }
  async clear() { await (await this.db()).clear(STORE) }
}