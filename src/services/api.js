import axios from 'axios';

const currencyApi = axios.create({
  baseURL: 'https://api.exchangerate-api.com/v4/latest',
  timeout: 8000,
});

export async function getCurrencyRates(base = 'INR') {
  const response = await currencyApi.get(`/${base}`);
  return response.data;
}

export default currencyApi;
