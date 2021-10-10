import React from 'react'
import PropTypes from 'prop-types'

import Switch from './Switch';

const PlusMinusBtn = props => {
  const { sign, amount, setAmount } = props;
  return (
    <button
      className={`btn btn-plus-minus ${sign ? 'plus' : 'minus'}`}
      onClick={(e) => {
        e.preventDefault();
        setAmount(amount);
      }}
    >
      {sign ? '+' : '-'}{amount}
    </button>
  )
}

PlusMinusBtn.propTypes = {
  sign: PropTypes.bool.isRequired,
  amount: PropTypes.number.isRequired,
  setAmount: PropTypes.func
}

export const AmountInput = props => {
  const { amount, setAmount, signSwitch, setSignSwitch } = props;
  const INC_DEC_AMOUNTS = [5, 10, 50, 100, 1000];

  const incDecAmount = (value) => {
    setAmount(amount + (signSwitch ? value : -value));
  }

  return (
    <div className="form-control">
      <label htmlFor="amount">Amount</label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 10fr' }}>
        <Switch
          active={signSwitch}
          setActive={setSignSwitch}
          style={{ marginTop: '0.2em', marginRight: '0.3em' }}
        />
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Enter amount..."
        />
        <div />
        <div className="btn-group">
          {INC_DEC_AMOUNTS.map(value => (
            <PlusMinusBtn key={value} sign={signSwitch} amount={value} setAmount={incDecAmount}/>
          ))}
        </div>
      </div>
    </div>
  )
}

AmountInput.propTypes = {
  amount: PropTypes.number,
  setAmount: PropTypes.func,
  signSwitch: PropTypes.bool,
  setSignSwitch: PropTypes.func
}
