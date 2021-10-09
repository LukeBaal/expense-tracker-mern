import React, { useState, useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';
import { TextInput } from './common/TextInput';
import { DateInput } from './common/DateInput';
import { AmountInput } from './common/AmountInput';

export const AddRecurringTransaction = () => {
    const [text, setText] = useState('');
    const [date, setDate] = useState('');
    const [amount, setAmount] = useState(0);
    const [signSwitch, setSignSwitch] = useState(false);
    const [frequencyValue, setFrequencyValue] = useState(1);
    const [frequencyUnit, setFrequencyUnit] = useState("Weeks");

    const { loading, addTransaction, setLoading } = useContext(GlobalContext);

    const onSubmit = e => {
        e.preventDefault();

        const newTransaction = {
            text,
            date: new Date(`20${date}`),
            frequencyValue,
            frequencyUnit,
            amount: Math.abs(Number(amount)) * (signSwitch ? 1 : -1)
        };

        setLoading();
        addTransaction(newTransaction);
    };

    const onFrequencyBtnClick = (e, freq) => {
        e.preventDefault();
        setFrequencyUnit(freq);
    }


    return (
        <>
            <h3>Add recurring transaction</h3>
            <form onSubmit={onSubmit}>
                <TextInput text={text} setText={setText} label='Text' placeholder="Enter text..." />
                <DateInput date={date} setDate={setDate} />
                <div className="form-control">
                    <label htmlFor="frequency">Frequency</label>
                    <div style={{ display: 'flex' }}>
                        <input
                            type="number"
                            value={frequencyValue}
                            onChange={e => setFrequencyValue(e.target.value)}
                            placeholder="Enter amount..."
                            min={1}
                        />
                        <div className="btn-toggle-group">
                            <button className={`btn btn-toggle ${frequencyUnit === 'Weeks' ? 'active' : ''}`} onClick={(e) => onFrequencyBtnClick(e, 'Weeks')}>Weeks</button>
                            <button className={`btn btn-toggle ${frequencyUnit === 'Months' ? 'active' : ''}`} onClick={(e) => onFrequencyBtnClick(e, 'Months')}>Months</button>
                            <button className={`btn btn-toggle ${frequencyUnit === 'Years' ? 'active' : ''}`} onClick={(e) => onFrequencyBtnClick(e, 'Years')}>Years</button>
                        </div>
                    </div>
                </div>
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
