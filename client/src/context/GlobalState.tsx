import React, { createContext, useReducer, ReactNode } from 'react';
import TransactionReducer from './TransactionReducer';
import axios from 'axios';
import { GlobalState, Transaction, Action, DateFilter, HistoryFilter, HistoryFilters } from '.';

interface GlobalContextProps {
  defaults?: Partial<GlobalState>;
  children?: ReactNode | ReactNode[];
}

export const filters: HistoryFilters = {
  WEEK: { id: 'WEEK', label: '1w', weeks: 1, months: 0 },
  THREE_WEEKS: { id: 'THREE_WEEKS', label: '3w', weeks: 3, months: 0 },
  MONTH: { id: 'MONTH', label: '1m', weeks: 0, months: 1 },
  THREE_MONTHS: { id: 'THREE_MONTHS', label: '3m', weeks: 0, months: 3 },
  YEAR: { id: 'YEAR', label: '1y', weeks: 0, months: 12 }
};

const initialState: GlobalState = {
  transactions: [],
  recurringTransactions: [],
  historyFilter: filters.MONTH, 
  error: null,
  loading: true,
  setLoading: () => null,
  getTransactions: (filter: DateFilter) => null,
  getRecurringTransactions: () => null,
  addTransaction: (transaction: Transaction) => {},
  deleteTransaction: (id: string) => {},
  setHistoryFilter: () => {}
};

// Create context
export const GlobalContext: React.Context<GlobalState> = createContext<
  GlobalState
>(initialState);

export const GlobalProvider: any = (props: GlobalContextProps): any => {
  // Provider component
  const [state, dispatch]: [GlobalState, React.Dispatch<Action>] = useReducer(
    TransactionReducer,
    initialState
  );

  function setLoading() {
    dispatch({
      type: 'LOADING'
    });
  }

  // Actions
  async function getTransactions(filter: DateFilter): Promise<void> {
    try {
      const res: any = await axios.get(
        `/api/v1/transactions?weeks=${filter.weeks}&months=${filter.months}`
      );

      dispatch({
        type: 'GET_TRANSACTIONS',
        payload: res.data.data
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: 'ERROR' //err.response.data.error
      });
    }
  }

  async function getRecurringTransactions(): Promise<void> {
    try {
      const res: any = await axios.get(
        `/api/v1/transactions/recurring`
      );

      dispatch({
        type: 'GET_RECURRING_TRANSACTIONS',
        payload: res.data.data
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: 'ERROR' //err.response.data.error
      });
    }
  }

  async function deleteTransaction(id: string) {
    try {
      await axios.delete(`/api/v1/transactions/${id}`);

      dispatch({
        type: 'DELETE_TRANSACTION',
        payload: id
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: err.response.data.error
      });
    }
  }

  async function addTransaction(transaction: Transaction) {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    try {
      const res: any = await axios.post('/api/v1/transactions', transaction, config);

      dispatch({
        type: 'ADD_TRANSACTION',
        payload: res.data.data
      });
    } catch (err) {
      dispatch({
        type: 'TRANSACTION_ERROR',
        payload: err.response.data.error
      });
    }
  }

  function setHistoryFilter(historyFilter: HistoryFilter) {
    dispatch({
      type: 'SET_HISTORY_FILTER',
      payload: historyFilter
    });
  }

  return (
    <GlobalContext.Provider
      value={{
        transactions: state.transactions,
        recurringTransactions: state.recurringTransactions,
        historyFilter: state.historyFilter,
        error: state.error,
        loading: state.loading,
        setLoading,
        getTransactions,
        getRecurringTransactions,
        deleteTransaction,
        addTransaction,
        setHistoryFilter
      }}
    >
      {props.children}
    </GlobalContext.Provider>
  );
};
