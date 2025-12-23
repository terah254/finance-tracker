function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transaction-list">
      <h3>History</h3>
      <ul>
        {transactions.map((transaction) => (
          <li
            key={transaction.id}
            className={transaction.amount > 0 ? 'plus' : 'minus'}
          >
            {transaction.text} <span>${transaction.amount.toFixed(2)}</span>
            <button onClick={() => onDelete(transaction.id)} className="delete-btn">
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;