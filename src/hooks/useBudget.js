import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { format } from 'date-fns';

export function useBudget() {
  const { transactions, budget, setBudget } = useFinance();

  const currentMonth = format(new Date(), 'yyyy-MM');

  const analytics = useMemo(() => {
    const currentMonthExpenses = transactions.filter(t =>
      t.type === 'expense' && t.date.startsWith(currentMonth)
    );

    const totalSpent = currentMonthExpenses.reduce((sum, t) => sum + t.amount, 0);
    const remaining = budget.monthlyBudget - totalSpent;
    const percentUsed = budget.monthlyBudget > 0
      ? Math.min((totalSpent / budget.monthlyBudget) * 100, 100)
      : 0;

    const byCategory = currentMonthExpenses.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return { totalSpent, remaining, percentUsed, byCategory };
  }, [transactions, budget, currentMonth]);

  return { budget, setBudget, ...analytics };
}
