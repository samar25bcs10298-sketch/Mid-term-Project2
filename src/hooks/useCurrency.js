import { useState, useEffect } from 'react';
import { getCurrencyRates } from '../services/api';

export function useCurrency() {
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCurrency, setSelectedCurrency] = useState('INR');

  useEffect(() => {
    const fetchRates = async () => {
      setLoading(true);
      try {
        const data = await getCurrencyRates();
        setRates(data.rates || {});
      } catch (err) {
        setError('Failed to fetch currency rates');
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  const convert = (amountInINR, targetCurrency = selectedCurrency) => {
    if (targetCurrency === 'INR') return amountInINR;
    const rate = rates[targetCurrency];
    if (!rate) return amountInINR;
    return amountInINR * rate;
  };

  const formatCurrency = (amount, currency = 'INR') => {
    const symbols = { INR: '₹', USD: '$', EUR: '€', GBP: '£', JPY: '¥' };
    const symbol = symbols[currency] || currency + ' ';
    return `${symbol}${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return { rates, loading, error, selectedCurrency, setSelectedCurrency, convert, formatCurrency };
}
