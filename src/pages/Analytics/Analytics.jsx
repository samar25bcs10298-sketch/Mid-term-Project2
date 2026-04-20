import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MdLoop, MdTrendingUp, MdTrendingDown } from 'react-icons/md';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import { useFinance } from '../../context/FinanceContext';
import SpendingPieChart from '../../components/Charts/SpendingPieChart';
import MonthlyTrendLine from '../../components/Charts/MonthlyTrendLine';
import IncomeVsExpenseBar from '../../components/Charts/IncomeVsExpenseBar';
import { CATEGORY_COLORS } from '../../utils/currencyFormatter';
import './Analytics.css';

export default function Analytics() {
  const { transactions } = useFinance();
  const [months, setMonths] = useState(6);

  const totalIncome = useMemo(() => transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpenses = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [transactions]);
  const savingsRate = totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1) : 0;

  const topCategories = useMemo(() => {
    const byCategory = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    return Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
  }, [transactions]);

  const recurringExpenses = transactions.filter(t => t.recurring && t.type === 'expense');
  const recurringTotal = recurringExpenses.reduce((s, t) => s + t.amount, 0);

  const avgMonthly = useMemo(() => {
    const byMonth = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      const m = t.date.slice(0, 7);
      byMonth[m] = (byMonth[m] || 0) + t.amount;
    });
    const vals = Object.values(byMonth);
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  }, [transactions]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Analytics</h1>
        <p className="page-subtitle">Detailed financial insights and trends</p>
      </div>

      {/* Summary row */}
      <div className="analytics-summary-row">
        {[
          { label: 'Total Income', value: `₹${totalIncome.toLocaleString('en-IN')}`, icon: <MdTrendingUp />, color: 'var(--green)' },
          { label: 'Total Expenses', value: `₹${totalExpenses.toLocaleString('en-IN')}`, icon: <MdTrendingDown />, color: 'var(--red)' },
          { label: 'Savings Rate', value: `${savingsRate}%`, icon: '💡', color: 'var(--accent-hover)' },
          { label: 'Avg Monthly Spend', value: `₹${Math.round(avgMonthly).toLocaleString('en-IN')}`, icon: '📊', color: 'var(--yellow)' },
          { label: 'Recurring/mo', value: `₹${recurringTotal.toLocaleString('en-IN')}`, icon: <MdLoop />, color: 'var(--text-secondary)' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} className="analytics-stat-card card">
            <div className="analytics-stat-icon" style={{ color: s.color }}>{s.icon}</div>
            <div className="analytics-stat-label">{s.label}</div>
            <div className="analytics-stat-val" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="charts-grid" style={{ marginTop: 24 }}>
        <div className="card">
          <h3 className="card-section-title">Spending by Category</h3>
          <SpendingPieChart transactions={transactions} />
        </div>
        <div className="card">
          <h3 className="card-section-title">Income vs Expenses (4 months)</h3>
          <IncomeVsExpenseBar transactions={transactions} />
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h3 className="card-section-title">Monthly Spending Trend (6 months)</h3>
        <MonthlyTrendLine transactions={transactions} />
      </div>

      {/* Top categories ranked */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 20 }}>
        <div className="card">
          <h3 className="card-section-title" style={{ marginBottom: 16 }}>Top Spending Categories</h3>
          {topCategories.length === 0 ? (
            <div className="empty-state"><p>No data</p></div>
          ) : (
            topCategories.slice(0, 6).map(([cat, amt], i) => {
              const color = CATEGORY_COLORS[cat] || '#94a3b8';
              const pct = totalExpenses > 0 ? (amt / totalExpenses) * 100 : 0;
              return (
                <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <span style={{ width: 22, fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>#{i + 1}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{cat}</span>
                      <span style={{ fontSize: '0.88rem', fontWeight: 700, color }}>₹{amt.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="progress-bar-wrap">
                      <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="card">
          <h3 className="card-section-title" style={{ marginBottom: 16 }}>
            Recurring Expenses
            <span className="badge badge-recurring" style={{ marginLeft: 8 }}>
              <MdLoop size={10} /> ₹{recurringTotal.toLocaleString('en-IN')}/mo
            </span>
          </h3>
          {recurringExpenses.length === 0 ? (
            <div className="empty-state"><p>No recurring expenses</p></div>
          ) : (
            recurringExpenses.map(t => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{t.title}</div>
                  <div style={{ fontSize: '0.78rem', color: CATEGORY_COLORS[t.category] || '#94a3b8' }}>{t.category}</div>
                </div>
                <span style={{ fontWeight: 700, color: 'var(--red)' }}>-₹{t.amount.toLocaleString('en-IN')}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
