function Header({ balance, income, expense }) {
  return (
    <div className="header">
      <h2>Finance Tracker</h2>
      <div className="balance">
        <h4>Your Balance</h4>
        <h1>${balance.toFixed(2)}</h1>
      </div>
      <div className="income-expense">
        <div className="income">
          <h4>Income</h4>
          <p>+${income.toFixed(2)}</p>
        </div>
        <div className="expense">
          <h4>Expense</h4>
          <p>-${expense.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default Header;