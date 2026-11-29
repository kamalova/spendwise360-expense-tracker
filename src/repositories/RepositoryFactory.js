import { LocalStorageExpenseRepository } from './LocalStorageExpenseRepository.js'
import { IndexedDBExpenseRepository } from './IndexedDBExpenseRepository.js'
export function createExpenseRepository(provider) {
  if (provider === 'indexeddb') return new IndexedDBExpenseRepository()
  return new LocalStorageExpenseRepository()
}
export const STORAGE_PROVIDER_KEY = 'spendwise360.storage-provider'
export function getSavedProvider() {
  try { return localStorage.getItem(STORAGE_PROVIDER_KEY) || 'localstorage' }
  catch { return 'localstorage' }
}
export function saveProvider(provider) {
  try { localStorage.setItem(STORAGE_PROVIDER_KEY, provider) } catch { /* storage preference is best effort */ }
}