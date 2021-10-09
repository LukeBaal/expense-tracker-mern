import React from 'react'
import PropTypes from 'prop-types'

import Switch from './Switch';

export const AmountInput = props => {
    const { amount, setAmount, signSwitch, setSignSwitch } = props;
    return (
        <div className="form-control">
          <label htmlFor="amount">Amount</label>
          <div style={{ display: 'flex' }}>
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
