import { Account } from './Account';
import { formatNumber } from './Utils';

export const MainClientContent = (props) => {
  const { user } = props;
  console.log(user);

  // ✅ Ensure transactions always exists
  const transactions = (user?.transactions || []).map((transaction, index) => {
    const className = index % 2 === 0 ? 'even' : 'odd';
    return (
      <div className={`transaction-item ${className}`} key={index}>
        <div>{transaction.date}</div>
        <div>{transaction.title}</div>
        <div>
          {transaction.type === 'debit'
            ? formatNumber(transaction.amount * -1)
            : formatNumber(transaction.amount)}
        </div>
      </div>
    );
  });

  return (
    <section id="main-content">
      <h1 className="main">My Account</h1>

      {/* ✅ Fallback in case user or balance is missing */}
      {user ? (
        <>
          <Account
            type={user.type || 'N/A'}
            accountNumber={user.number || 'N/A'}
            balance={user.balance || 0}
            fullname={user.fullname || 'User'}
          />

          <div id="transactions">
            <h2>Transactions</h2>
            <div id="transaction-div">
              {transactions.length > 0 ? (
                transactions
              ) : (
                <p>No transactions available</p>
              )}
            </div>
          </div>
        </>
      ) : (
        <p>Loading user information...</p>
      )}
    </section>
  );
};
