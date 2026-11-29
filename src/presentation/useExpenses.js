import { useCallback, useEffect, useMemo, useState } from 'react'
import { ExpenseService } from '../services/ExpenseService.js'
import { createExpenseRepository, getSavedProvider, saveProvider } from '../repositories/RepositoryFactory.js'
export function useExpenses() {
  const [provider, setProvider] = useState(getSavedProvider)
  const [repository, setRepository] = useState(() => createExpenseRepository(getSavedProvider()))
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const service = useMemo(() => new ExpenseService(repository), [repository])
  const refresh = useCallback(async () => {
    setLoading(true); setError('')
    try { setExpenses(await service.getExpenses()) }
    catch { setError('Could not load expenses. Please try again.'); }
    finally { setLoading(false) }
  }, [service])
  useEffect(() => { refresh() }, [refresh])
  const switchProvider = async next => {
    if (next === provider) return
    try {
      const target = createExpenseRepository(next)
      await service.moveAllTo(target)
      saveProvider(next); setProvider(next); setRepository(target)
    } catch {
      setError('Storage could not be switched. Your current storage remains selected.')
    }
  }
  const run = async action => { const result = await action(); await refresh(); return result }
  return { expenses, loading, error, provider, switchProvider, refresh,
    add: input => run(() => service.createExpense(input)),
    update: (id,input) => run(() => service.updateExpense(id,input)),
    remove: id => run(() => service.deleteExpense(id)) }
}