import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { TextInput } from './common/TextInput';
import { DateInput } from './common/DateInput';
import { AmountInput } from './common/AmountInput';

export const AddTransaction = () => {
  const [text, setText] = useState('');
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState(0);
  const [signSwitch, setSignSwitch] = useState(false);

  const { loading, addTransaction, setLoading } = useContext(GlobalContext);

  const onSubmit = e => {
    e.preventDefault();

    const newTransaction = {
      text,
      date: new Date(`20${date}`),
      amount: Math.abs(Number(amount)) * (signSwitch ? 1 : -1)
    };

    setLoading();
    addTransaction(newTransaction);
  };

  return (
    <>
      <h3>Add new transaction</h3>
      <form onSubmit={onSubmit}>
        <TextInput text={text} setText={setText} label='Text' placeholder="Enter text..." />
        <DateInput date={date} setDate={setDate} />
        <AmountInput amount={amount} setAmount={setAmount} signSwitch={signSwitch} setSignSwitch={setSignSwitch} />
        <button className="btn" disabled={loading}>
          {loading ? (
            'Loading...'
          ) : (
            <>
              <span>Add transaction</span> <i className="fas fa-plus"></i>
            </>
          )}
        </button>
      </form>
    </>
  );
};
