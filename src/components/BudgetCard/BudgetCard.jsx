import './BudgetCard.css';

export default function BudgetCard({ budget, totalSpent, remaining, percentUsed }) {
  const getColor = () => {
    if (percentUsed >= 90) return 'var(--red)';
    if (percentUsed >= 75) return 'var(--yellow)';
    return 'var(--green)';
  };

  const color = getColor();

  return (
    <div className="budget-card card">
      <div className="budget-header">
        <div>
          <p className="budget-label">Monthly Budget</p>
          <p className="budget-amount">₹{budget.monthlyBudget.toLocaleString('en-IN')}</p>
        </div>
        <div className={`budget-pct ${percentUsed >= 90 ? 'danger' : percentUsed >= 75 ? 'warn' : 'ok'}`}>
          {percentUsed.toFixed(0)}%
        </div>
      </div>

      <div className="progress-bar-wrap" style={{ marginTop: 16 }}>
        <div
          className="progress-bar-fill"
          style={{ width: `${percentUsed}%`, background: color }}
        />
      </div>

      <div className="budget-stats">
        <div className="budget-stat">
          <span className="budget-stat-label">Spent</span>
          <span className="budget-stat-val" style={{ color: 'var(--red)' }}>
            ₹{totalSpent.toLocaleString('en-IN')}
          </span>
        </div>
        <div className="budget-stat">
          <span className="budget-stat-label">Remaining</span>
          <span className="budget-stat-val" style={{ color: remaining >= 0 ? 'var(--green)' : 'var(--red)' }}>
            ₹{Math.abs(remaining).toLocaleString('en-IN')}
            {remaining < 0 ? ' over' : ''}
          </span>
        </div>
      </div>

      {percentUsed >= 80 && (
        <div className={`budget-alert ${percentUsed >= 90 ? 'danger' : 'warn'}`}>
          {percentUsed >= 90
            ? '⚠️ You have exceeded 90% of your budget!'
            : '⚠️ You are approaching your budget limit!'}
        </div>
      )}
    </div>
  );
}
