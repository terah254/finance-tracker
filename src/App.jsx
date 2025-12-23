import { useState, useEffect } from 'react';
import Header from './components/Header';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const storedTransactions = JSON.parse(localStorage.getItem('transactions'));
    if (storedTransactions) {
      setTransactions(storedTransactions);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { id: Date.now(), ...transaction }]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((transaction) => transaction.id !== id));
  };

  const calculateBalance = () => {
    return transactions.reduce((acc, item) => acc + item.amount, 0);
  };

  const calculateIncome = () => {
    return transactions
      .filter((item) => item.amount > 0)
      .reduce((acc, item) => acc + item.amount, 0);
  };

  const calculateExpense = () => {
    return transactions
      .filter((item) => item.amount < 0)
      .reduce((acc, item) => acc + Math.abs(item.amount), 0);
  };

  return (
    <div className="container">
      <Header
        balance={calculateBalance()}
        income={calculateIncome()}
        expense={calculateExpense()}
      />
      <AddTransaction onAdd={addTransaction} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
    </div>
  );
}

export default App;