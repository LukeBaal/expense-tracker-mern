export interface Transaction {
  _id: string;
  event_id: string;
  text: string;
  frequencyValue?: string,
  frequencyUnit?: string,
  date: Date;
  createAt: Date;
}

export interface HistoryFilter {
  id: String;
  label: String;
  weeks: Number;
  months: Number;
}

export interface HistoryFilters {
  WEEK: HistoryFilter;
  THREE_WEEKS: HistoryFilter;
  MONTH: HistoryFilter;
  THREE_MONTHS: HistoryFilter;
  YEAR: HistoryFilter;
}

export interface GlobalState {
  transactions: Transaction[];
  recurringTransactions: Transaction[];
  historyFilter: HistoryFilter,
  error: string | null;
  loading: boolean;
  setLoading: () => void;
  getTransactions: (filter: DateFilter) => Promise<void> | null;
  getRecurringTransactions: () => Promise<void> | null;
  addTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  setHistoryFilter: (historyFilter: HistoryFilter) => void;
}

export interface DateFilter {
  weeks: number;
  months: number;
}

export type Action =
  | { type: 'LOADING' }
  | { type: 'GET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'GET_RECURRING_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'SET_HISTORY_FILTER'; payload: HistoryFilter }
  | { type: 'TRANSACTION_ERROR'; payload: string };
