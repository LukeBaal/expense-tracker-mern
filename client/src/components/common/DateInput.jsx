import React from 'react'
import PropTypes from 'prop-types'

export const DateInput = props => {
    const { date, setDate } = props;

    const setDateToday = e => {
        const today = new Date();
    
        let month = today.getMonth() + 1;
        month = month < 10 ? '0' + month : month;
    
        const date = `${today.getFullYear() % 2000}/${month}/${today.getDate()}`;
    
        setDate(date);
      };

    return (
        <div className="form-control">
          <label htmlFor="text">Date</label>
          <div style={{ display: 'flex' }}>
            <div
              className="btn"
              style={{ width: 'initial', margin: '0', marginRight: '1em' }}
              onClick={setDateToday}
            >
              Today
            </div>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              placeholder="yy/mm/dd"
            />
          </div>
        </div>
    )
}

DateInput.propTypes = {
    date: PropTypes.string,
    setDate: PropTypes.func
}
