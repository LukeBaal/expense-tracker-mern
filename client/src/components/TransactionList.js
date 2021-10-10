import React, { useContext, useEffect, useState } from 'react';
import { Transaction } from './Transaction';

import { GlobalContext,filters } from '../context/GlobalState';

export const TransactionList = () => {

  const { transactions, getTransactions, historyFilter, setHistoryFilter } = useContext(GlobalContext);

  useEffect(() => {
    getTransactions(historyFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [historyFilter]);

  return (
    <>
      <h3 style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>History</span>
        <div className="form-group inline right">
          <i className="fas fa-calendar"></i>
          <select
            defaultValue={historyFilter.id}
            onChange={e => setHistoryFilter(filters[e.target.value])}
          >
            {Object.keys(filters).map(key => (
              <option key={filters[key].label} value={key}>
                {filters[key].label}
              </option>
            ))}
          </select>
        </div>
      </h3>
      <ul className="list">
        {transactions.map(transaction => (
          <Transaction key={transaction.event_id} transaction={transaction} />
        ))}
      </ul>
    </>
  );
};
