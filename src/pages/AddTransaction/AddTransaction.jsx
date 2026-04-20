import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { MdArrowBack, MdSave } from 'react-icons/md';
import { useFinance } from '../../context/FinanceContext';
import { EXPENSE_CATEGORIES } from '../../utils/currencyFormatter';
import './AddTransaction.css';

const schema = yup.object({
  title: yup.string().required('Title is required').min(2, 'Title must be at least 2 characters'),
  amount: yup.number().typeError('Amount must be a number').positive('Amount must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
});

export default function AddTransaction() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const { transactions, addTransaction, updateTransaction } = useFinance();

  const isEdit = Boolean(editId);
  const existing = isEdit ? transactions.find(t => t.id === editId) : null;

  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: format(new Date(), 'yyyy-MM-dd'),
      notes: '',
      recurring: false,
    },
  });

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        amount: existing.amount,
        category: existing.category,
        type: existing.type,
        date: existing.date,
        notes: existing.notes || '',
        recurring: existing.recurring || false,
      });
    }
  }, [existing, reset]);

  const typeValue = watch('type');

  const onSubmit = async (data) => {
    const payload = { ...data, amount: parseFloat(data.amount) };
    if (isEdit) {
      updateTransaction(editId, payload);
      toast.success('Transaction updated!');
    } else {
      addTransaction(payload);
      toast.success('Transaction added!');
    }
    navigate('/transactions');
  };

  const categories = typeValue === 'income' ? ['Income', 'Other'] : EXPENSE_CATEGORIES;

  return (
    <div>
      <div className="page-header flex-between">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)}>
            <MdArrowBack size={16} /> Back
          </button>
          <h1 className="page-title" style={{ marginTop: 8 }}>
            {isEdit ? 'Edit Transaction' : 'Add Transaction'}
          </h1>
          <p className="page-subtitle">{isEdit ? 'Update transaction details' : 'Record a new income or expense'}</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="add-form-card card"
      >
        {/* Type Toggle */}
        <div className="type-toggle-row">
          <label className="form-label">Transaction Type</label>
          <div className="type-toggle">
            <label className={`type-btn ${typeValue === 'income' ? 'active income' : ''}`}>
              <input type="radio" value="income" {...register('type')} style={{ display: 'none' }} />
              💰 Income
            </label>
            <label className={`type-btn ${typeValue === 'expense' ? 'active expense' : ''}`}>
              <input type="radio" value="expense" {...register('type')} style={{ display: 'none' }} />
              💸 Expense
            </label>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="add-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input {...register('title')} placeholder="e.g. Salary, Netflix..." className={`form-input ${errors.title ? 'error' : ''}`} />
              {errors.title && <span className="form-error">{errors.title.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Amount (₹) *</label>
              <input {...register('amount')} type="number" step="0.01" placeholder="0.00" className={`form-input ${errors.amount ? 'error' : ''}`} />
              {errors.amount && <span className="form-error">{errors.amount.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select {...register('category')} className="form-select">
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              {errors.category && <span className="form-error">{errors.category.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Date *</label>
              <input {...register('date')} type="date" className={`form-input ${errors.date ? 'error' : ''}`} />
              {errors.date && <span className="form-error">{errors.date.message}</span>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea {...register('notes')} placeholder="Add any additional notes..." className="form-textarea" />
          </div>

          <div className="toggle-wrap" style={{ padding: '8px 0' }}>
            <label className="toggle">
              <input type="checkbox" {...register('recurring')} />
              <span className="toggle-slider"></span>
            </label>
            <div>
              <span className="font-medium" style={{ fontSize: '0.9rem' }}>Recurring Transaction</span>
              <p className="text-xs text-muted">Mark if this repeats monthly (e.g., rent, subscriptions)</p>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              <MdSave size={18} />
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
