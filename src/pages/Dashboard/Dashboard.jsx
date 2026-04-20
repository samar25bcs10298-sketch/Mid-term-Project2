import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdTrendingUp, MdTrendingDown, MdAccountBalance, MdCategory, MdArrowForward } from 'react-icons/md';
import { useFinance } from '../../context/FinanceContext';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import SpendingPieChart from '../../components/Charts/SpendingPieChart';
import IncomeVsExpenseBar from '../../components/Charts/IncomeVsExpenseBar';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import { formatCurrency } from '../../utils/currencyFormatter';
import { toast } from 'react-toastify';
import './Dashboard.css';

const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY'];

function KpiCard({ icon, label, value, color, gradient, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="kpi-card card"
      style={{ '--kpi-color': color }}
    >
      <div className="kpi-icon" style={{ background: `${color}22` }}>{icon}</div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value" style={{ color }}>{value}</div>
    </motion.div>
  );
}

export default function Dashboard() {
  const { transactions, deleteTransaction } = useFinance();
  const { budget, totalSpent, remaining, percentUsed } = useBudget();
  const { rates, loading: rateLoading, selectedCurrency, setSelectedCurrency, convert, formatCurrency: fmtCur } = useCurrency();
  const navigate = useNavigate();

  const totalIncome = useMemo(() => transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpenses = useMemo(() => transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0), [transactions]);
  const netBalance = totalIncome - totalExpenses;

  const topCategory = useMemo(() => {
    const byCategory = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
    const sorted = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
    return sorted[0] ? sorted[0][0] : 'N/A';
  }, [transactions]);

  const recent = transactions.slice(0, 5);

  const handleDelete = (id) => {
    deleteTransaction(id);
    toast.success('Transaction deleted');
  };

  return (
    <div>
      <div className="page-header flex-between">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your financial overview at a glance</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/transactions/new')}>
          + Add Transaction
        </button>
      </div>

      {/* KPI Cards */}
      <div className="kpi-grid">
        <KpiCard
          icon={<MdTrendingUp size={22} />}
          label="Total Income"
          value={formatCurrency(totalIncome)}
          color="var(--green)"
          delay={0}
        />
        <KpiCard
          icon={<MdTrendingDown size={22} />}
          label="Total Expenses"
          value={formatCurrency(totalExpenses)}
          color="var(--red)"
          delay={0.05}
        />
        <KpiCard
          icon={<MdAccountBalance size={22} />}
          label="Net Balance"
          value={formatCurrency(Math.abs(netBalance))}
          color={netBalance >= 0 ? 'var(--green)' : 'var(--red)'}
          delay={0.1}
        />
        <KpiCard
          icon={<MdCategory size={22} />}
          label="Top Category"
          value={topCategory}
          color="var(--accent-hover)"
          delay={0.15}
        />
      </div>

      {/* Budget + Currency Converter */}
      <div className="dashboard-row" style={{ marginTop: 24 }}>
        <div style={{ flex: 1 }}>
          <BudgetCard budget={budget} totalSpent={totalSpent} remaining={remaining} percentUsed={percentUsed} />
        </div>

        <div className="card currency-card" style={{ minWidth: 260 }}>
          <h3 className="card-section-title">Currency Converter</h3>
          <p className="text-sm text-muted" style={{ marginBottom: 12 }}>Convert ₹ to another currency</p>
          <div className="currency-select-wrap">
            {CURRENCIES.map(cur => (
              <button
                key={cur}
                className={`currency-btn ${selectedCurrency === cur ? 'active' : ''}`}
                onClick={() => setSelectedCurrency(cur)}
              >
                {cur}
              </button>
            ))}
          </div>
          {rateLoading ? (
            <div className="flex-center" style={{ height: 60 }}><div className="spinner" /></div>
          ) : (
            <div className="currency-result">
              <span className="currency-from">₹{totalIncome.toLocaleString('en-IN')}</span>
              <MdArrowForward color="var(--text-muted)" />
              <span className="currency-to">
                {selectedCurrency} {convert(totalIncome, selectedCurrency).toLocaleString('en-US', { maximumFractionDigits: 2 })}
              </span>
            </div>
          )}
          <p className="text-xs text-muted" style={{ marginTop: 8 }}>Total income converted</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid" style={{ marginTop: 24 }}>
        <div className="card">
          <h3 className="card-section-title">Spending by Category</h3>
          <SpendingPieChart transactions={transactions} />
        </div>
        <div className="card">
          <h3 className="card-section-title">Income vs Expenses</h3>
          <IncomeVsExpenseBar transactions={transactions} />
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card" style={{ marginTop: 24 }}>
        <div className="flex-between" style={{ marginBottom: 16 }}>
          <h3 className="card-section-title">Recent Transactions</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/transactions')}>View All →</button>
        </div>
        <div className="flex-col gap-1">
          {recent.length === 0 ? (
            <div className="empty-state"><p>No transactions yet</p></div>
          ) : (
            recent.map(t => <TransactionCard key={t.id} transaction={t} onDelete={handleDelete} />)
          )}
        </div>
      </div>
    </div>
  );
}
