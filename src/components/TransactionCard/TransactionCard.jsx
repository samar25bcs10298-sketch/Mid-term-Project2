import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MdEdit, MdDelete, MdLoop, MdExpandMore, MdExpandLess } from 'react-icons/md';
import { formatDate, formatCurrency, CATEGORY_COLORS } from '../../utils/currencyFormatter';
import './TransactionCard.css';

const CATEGORY_ICONS = {
  Food: '🍔', Travel: '✈️', Rent: '🏠', Shopping: '🛍️',
  Entertainment: '🎬', Health: '💊', Utilities: '⚡',
  Subscriptions: '📱', Income: '💰', Other: '📦',
};

export default function TransactionCard({ transaction, onDelete, onEdit }) {
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  const { id, title, amount, category, type, date, notes, recurring } = transaction;
  const color = CATEGORY_COLORS[category] || '#94a3b8';
  const isIncome = type === 'income';

  const handleEdit = () => {
    navigate(`/transactions/new?edit=${id}`);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className={`tx-card ${recurring ? 'recurring' : ''}`}
    >
      <div className="tx-card-main">
        <div className="tx-icon" style={{ background: `${color}22`, color }}>
          {CATEGORY_ICONS[category] || '💳'}
        </div>

        <div className="tx-info">
          <div className="tx-title-row">
            <span className="tx-title">{title}</span>
            {recurring && (
              <span className="badge badge-recurring">
                <MdLoop size={10} /> Recurring
              </span>
            )}
          </div>
          <div className="tx-meta">
            <span className="tx-category" style={{ color }}>{category}</span>
            <span className="tx-dot">·</span>
            <span className="tx-date">{formatDate(date)}</span>
          </div>
        </div>

        <div className="tx-right">
          <div className={`tx-amount ${isIncome ? 'income' : 'expense'}`}>
            {isIncome ? '+' : '-'}{formatCurrency(amount)}
          </div>
          <div className="tx-actions">
            {notes && (
              <button className="btn-icon" onClick={() => setExpanded(!expanded)}>
                {expanded ? <MdExpandLess size={16} /> : <MdExpandMore size={16} />}
              </button>
            )}
            <button className="btn-icon" onClick={handleEdit} title="Edit">
              <MdEdit size={16} />
            </button>
            <button className="btn-icon danger" onClick={() => onDelete(id)} title="Delete">
              <MdDelete size={16} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && notes && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="tx-notes"
          >
            <p>{notes}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
