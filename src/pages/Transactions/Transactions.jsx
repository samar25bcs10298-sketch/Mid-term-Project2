import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MdAdd, MdReceiptLong } from 'react-icons/md';
import { toast } from 'react-toastify';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import { useTransactions } from '../../hooks/useTransactions';
import { useDebounce } from '../../hooks/useDebounce';
import './Transactions.css';

const DEFAULT_FILTERS = { category: 'all', type: 'all', sortBy: 'date', sortOrder: 'desc', dateFrom: '', dateTo: '' };

export default function Transactions() {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [showFilters, setShowFilters] = useState(false);

  const searchQuery = useDebounce(searchInput, 300);
  const { filtered, deleteTransaction } = useTransactions({ searchQuery, ...filters });

  const handleDelete = (id) => {
    deleteTransaction(id);
    toast.success('Transaction deleted');
  };

  return (
    <div>
      <div className="page-header flex-between">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{filtered.length} transaction{filtered.length !== 1 ? 's' : ''} found</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/transactions/new')}>
          <MdAdd size={18} /> Add New
        </button>
      </div>

      <div className="tx-controls card">
        <div className="tx-search-row">
          <SearchBar value={searchInput} onChange={setSearchInput} />
          <button className="btn btn-ghost btn-sm" onClick={() => setShowFilters(f => !f)}>
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
        {showFilters && (
          <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
            <Filters filters={filters} onChange={setFilters} />
          </div>
        )}
      </div>

      <div className="tx-list" style={{ marginTop: 16 }}>
        {filtered.length === 0 ? (
          <div className="empty-state card">
            <MdReceiptLong size={48} />
            <h3>No transactions found</h3>
            <p>Try adjusting your search or filters</p>
            <button className="btn btn-primary btn-sm" onClick={() => navigate('/transactions/new')}>
              Add Transaction
            </button>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.map(t => (
              <TransactionCard key={t.id} transaction={t} onDelete={handleDelete} />
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
