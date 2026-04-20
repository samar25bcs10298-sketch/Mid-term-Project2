import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { MdSave, MdAccountBalance } from 'react-icons/md';
import { useBudget } from '../../hooks/useBudget';
import { useFinance } from '../../context/FinanceContext';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import { CATEGORY_COLORS } from '../../utils/currencyFormatter';
import './Budget.css';

export default function Budget() {
  const { budget, setBudget, totalSpent, remaining, percentUsed, byCategory } = useBudget();
  const { transactions } = useFinance();
  const [inputBudget, setInputBudget] = useState(budget.monthlyBudget);

  const handleSave = () => {
    const val = parseFloat(inputBudget);
    if (isNaN(val) || val <= 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }
    setBudget({ monthlyBudget: val });
    toast.success('Budget updated!');
  };

  const categoryBreakdown = Object.entries(byCategory)
    .map(([cat, amount]) => ({ cat, amount, pct: totalSpent > 0 ? (amount / totalSpent) * 100 : 0 }))
    .sort((a, b) => b.amount - a.amount);

  const recurringTotal = transactions.filter(t => t.recurring && t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Budget Tracking</h1>
        <p className="page-subtitle">Set and monitor your monthly spending limits</p>
      </div>

      <div className="budget-page-grid">
        {/* Set Budget */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="card budget-set-card">
          <div className="flex" style={{ gap: 10, marginBottom: 16, alignItems: 'center' }}>
            <div style={{ background: 'rgba(99,102,241,0.15)', borderRadius: 10, padding: 10 }}>
              <MdAccountBalance size={22} color="var(--accent-hover)" />
            </div>
            <div>
              <h3 style={{ fontWeight: 600 }}>Set Monthly Budget</h3>
              <p className="text-xs text-muted">Define your spending limit for this month</p>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Budget Amount (₹)</label>
            <input
              type="number"
              className="form-input"
              value={inputBudget}
              onChange={e => setInputBudget(e.target.value)}
              placeholder="e.g. 50000"
            />
          </div>
          <button className="btn btn-primary w-full" style={{ marginTop: 16 }} onClick={handleSave}>
            <MdSave size={18} /> Save Budget
          </button>
        </motion.div>

        {/* Budget Card */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <BudgetCard budget={budget} totalSpent={totalSpent} remaining={remaining} percentUsed={percentUsed} />
        </motion.div>
      </div>

      {/* Category Breakdown */}
      <div className="card" style={{ marginTop: 24 }}>
        <h3 className="card-section-title" style={{ marginBottom: 20 }}>Spending by Category</h3>
        {categoryBreakdown.length === 0 ? (
          <div className="empty-state"><p>No expense data for this month</p></div>
        ) : (
          <div className="cat-breakdown-list">
            {categoryBreakdown.map(({ cat, amount, pct }) => {
              const color = CATEGORY_COLORS[cat] || '#94a3b8';
              return (
                <div key={cat} className="cat-row">
                  <div className="cat-label">
                    <div className="cat-dot" style={{ background: color }}></div>
                    <span>{cat}</span>
                  </div>
                  <div className="cat-bar-wrap">
                    <div className="progress-bar-wrap" style={{ flex: 1 }}>
                      <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color }} />
                    </div>
                    <span className="cat-pct" style={{ color }}>{pct.toFixed(0)}%</span>
                  </div>
                  <span className="cat-amount">₹{amount.toLocaleString('en-IN')}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recurring Expenses */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="flex-between" style={{ marginBottom: 16 }}>
          <h3 className="card-section-title">Recurring Expenses</h3>
          <span className="badge badge-recurring">Monthly: ₹{recurringTotal.toLocaleString('en-IN')}</span>
        </div>
        {transactions.filter(t => t.recurring && t.type === 'expense').length === 0 ? (
          <div className="empty-state"><p>No recurring expenses tracked</p></div>
        ) : (
          <div className="recurring-list">
            {transactions.filter(t => t.recurring && t.type === 'expense').map(t => (
              <div key={t.id} className="recurring-row">
                <span className="recurring-title">🔁 {t.title}</span>
                <span className="recurring-cat text-muted text-sm">{t.category}</span>
                <span className="recurring-amt">₹{t.amount.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
