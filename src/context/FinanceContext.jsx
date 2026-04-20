import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FinanceContext = createContext();

const SAMPLE_TRANSACTIONS = [
  { id: uuidv4(), title: 'Salary', amount: 55000, category: 'Income', type: 'income', date: '2026-03-01', notes: 'Monthly salary', recurring: true },
  { id: uuidv4(), title: 'Netflix', amount: 649, category: 'Subscriptions', type: 'expense', date: '2026-03-02', notes: 'Monthly subscription', recurring: true },
  { id: uuidv4(), title: 'Groceries', amount: 3200, category: 'Food', type: 'expense', date: '2026-03-05', notes: 'Weekly groceries', recurring: false },
  { id: uuidv4(), title: 'Rent', amount: 15000, category: 'Rent', type: 'expense', date: '2026-03-01', notes: 'Monthly rent', recurring: true },
  { id: uuidv4(), title: 'Gym Membership', amount: 1200, category: 'Health', type: 'expense', date: '2026-03-03', notes: 'Monthly gym', recurring: true },
  { id: uuidv4(), title: 'Freelance Project', amount: 12000, category: 'Income', type: 'income', date: '2026-03-10', notes: 'Web dev project', recurring: false },
  { id: uuidv4(), title: 'Electricity Bill', amount: 1800, category: 'Utilities', type: 'expense', date: '2026-03-08', notes: '', recurring: false },
  { id: uuidv4(), title: 'Zomato', amount: 850, category: 'Food', type: 'expense', date: '2026-03-12', notes: 'Office lunch', recurring: false },
  { id: uuidv4(), title: 'Amazon Shopping', amount: 4500, category: 'Shopping', type: 'expense', date: '2026-03-15', notes: 'Electronics accessories', recurring: false },
  { id: uuidv4(), title: 'Uber', amount: 620, category: 'Travel', type: 'expense', date: '2026-03-18', notes: 'Office commute', recurring: false },
  { id: uuidv4(), title: 'Spotify', amount: 119, category: 'Subscriptions', type: 'expense', date: '2026-03-02', notes: '', recurring: true },
  { id: uuidv4(), title: 'Medical Checkup', amount: 2200, category: 'Health', type: 'expense', date: '2026-03-20', notes: 'Annual checkup', recurring: false },
  { id: uuidv4(), title: 'Movie Tickets', amount: 700, category: 'Entertainment', type: 'expense', date: '2026-03-22', notes: 'Weekend outing', recurring: false },
  { id: uuidv4(), title: 'Bonus', amount: 10000, category: 'Income', type: 'income', date: '2026-03-15', notes: 'Performance bonus', recurring: false },
  { id: uuidv4(), title: 'Internet Bill', amount: 999, category: 'Utilities', type: 'expense', date: '2026-03-05', notes: '', recurring: true },
];

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : SAMPLE_TRANSACTIONS;
  });

  const [budget, setBudgetState] = useState(() => {
    const saved = localStorage.getItem('finance_budget');
    return saved ? JSON.parse(saved) : { monthlyBudget: 50000 };
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_budget', JSON.stringify(budget));
  }, [budget]);

  // Handle automatic generation of recurring transactions
  useEffect(() => {
    const today = new Date();
    // Using simple string slicing for YYYY-MM format
    const currentMonthPrefix = today.toISOString().slice(0, 7); 

    setTransactions(prevTransactions => {
      const recurringTxs = prevTransactions.filter(t => t.recurring);
      
      // Find the most recent instance of each recurring transaction by title
      const latestRecurring = {};
      recurringTxs.forEach(t => {
        if (!latestRecurring[t.title] || t.date > latestRecurring[t.title].date) {
          latestRecurring[t.title] = t;
        }
      });

      const newTransactionsToAdd = [];
      let stateChanged = false;

      Object.values(latestRecurring).forEach(template => {
        const templateMonth = template.date.slice(0, 7);
        
        // If the latest recurring transaction is from a past month
        if (templateMonth < currentMonthPrefix) {
          const day = template.date.slice(8, 10); // Extract "DD" (e.g. 01 for the 1st)
          const newDate = `${currentMonthPrefix}-${day}`;
          
          // Double check it hasn't somehow been added already
          const alreadyExists = prevTransactions.some(
            t => t.title === template.title && t.date === newDate
          );

          if (!alreadyExists) {
            newTransactionsToAdd.push({
              ...template,
              id: uuidv4(),
              date: newDate
            });
            stateChanged = true;
          }
        }
      });

      if (stateChanged) {
        return [...newTransactionsToAdd, ...prevTransactions];
      }
      return prevTransactions;
    });
  }, []); // Empty dependency array means this runs exactly once when the app loads


  const addTransaction = (transaction) => {
    const newTransaction = { ...transaction, id: uuidv4() };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev =>
      prev.map(t => t.id === id ? { ...t, ...updatedData } : t)
    );
  };

  const setBudget = (newBudget) => {
    setBudgetState(newBudget);
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      budget,
      addTransaction,
      deleteTransaction,
      updateTransaction,
      setBudget,
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within FinanceProvider');
  return context;
}

export default FinanceContext;
