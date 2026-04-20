import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useTransactions({ searchQuery = '', category = 'all', type = 'all', sortBy = 'date', sortOrder = 'desc', dateFrom = '', dateTo = '' } = {}) {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useFinance();

  const filtered = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(q) ||
        (t.notes && t.notes.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (category !== 'all') {
      result = result.filter(t => t.category === category);
    }

    // Type filter
    if (type !== 'all') {
      result = result.filter(t => t.type === type);
    }

    // Date range filter
    if (dateFrom) {
      result = result.filter(t => new Date(t.date) >= new Date(dateFrom));
    }
    if (dateTo) {
      result = result.filter(t => new Date(t.date) <= new Date(dateTo));
    }

    // Sorting
    result.sort((a, b) => {
      let valA, valB;
      if (sortBy === 'date') {
        valA = new Date(a.date);
        valB = new Date(b.date);
      } else if (sortBy === 'amount') {
        valA = a.amount;
        valB = b.amount;
      } else if (sortBy === 'category') {
        valA = a.category.toLowerCase();
        valB = b.category.toLowerCase();
      } else {
        valA = new Date(a.date);
        valB = new Date(b.date);
      }
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [transactions, searchQuery, category, type, sortBy, sortOrder, dateFrom, dateTo]);

  return { filtered, addTransaction, deleteTransaction, updateTransaction };
}
