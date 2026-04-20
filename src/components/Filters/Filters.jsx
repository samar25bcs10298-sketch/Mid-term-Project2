import { EXPENSE_CATEGORIES } from '../../utils/currencyFormatter';
import './Filters.css';

const TYPE_OPTIONS = [
  { value: 'all', label: 'All Types' },
  { value: 'income', label: 'Income' },
  { value: 'expense', label: 'Expense' },
];

const SORT_OPTIONS = [
  { value: 'date', label: 'Date' },
  { value: 'amount', label: 'Amount' },
  { value: 'category', label: 'Category' },
];

export default function Filters({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="filters">
      <div className="filter-group">
        <label className="filter-label">Category</label>
        <select className="form-select filter-select" value={filters.category} onChange={e => update('category', e.target.value)}>
          <option value="all">All Categories</option>
          <option value="Income">Income</option>
          {EXPENSE_CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Type</label>
        <select className="form-select filter-select" value={filters.type} onChange={e => update('type', e.target.value)}>
          {TYPE_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-label">Sort By</label>
        <div className="sort-wrap">
          <select className="form-select filter-select" value={filters.sortBy} onChange={e => update('sortBy', e.target.value)}>
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button
            className="sort-order-btn"
            onClick={() => update('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
            title={filters.sortOrder === 'asc' ? 'Ascending' : 'Descending'}
          >
            {filters.sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">From</label>
        <input type="date" className="form-input filter-input" value={filters.dateFrom} onChange={e => update('dateFrom', e.target.value)} />
      </div>

      <div className="filter-group">
        <label className="filter-label">To</label>
        <input type="date" className="form-input filter-input" value={filters.dateTo} onChange={e => update('dateTo', e.target.value)} />
      </div>

      <button
        className="btn btn-ghost btn-sm filter-reset"
        onClick={() => onChange({ category: 'all', type: 'all', sortBy: 'date', sortOrder: 'desc', dateFrom: '', dateTo: '' })}
      >
        Reset
      </button>
    </div>
  );
}
