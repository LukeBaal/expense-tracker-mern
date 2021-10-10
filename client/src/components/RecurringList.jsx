import React, { useContext, useEffect } from 'react';
import { Transaction } from './Transaction';

import { GlobalContext } from '../context/GlobalState';

export const RecurringList = () => {
  const { recurringTransactions, getRecurringTransactions } = useContext(GlobalContext);

  useEffect(() => {
    getRecurringTransactions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <h3 style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>Recurring Transactions</span>
      </h3>
      <ul className="list">
        {recurringTransactions.map(transaction => (
          <Transaction key={transaction._id} transaction={transaction} />
        ))}
      </ul>
    </>
  );
};
