import React from 'react'
import PropTypes from 'prop-types'

export const TextInput = props => {
    const { text, setText, label, placeholder } = props;

    return (
        <div className="form-control">
          <label htmlFor="text">{label}</label>
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder={ placeholder ? placeholder : `Enter ${label}...` }
          />
        </div>
    )
}

TextInput.propTypes = {
    label: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    text: PropTypes.string,
    setText: PropTypes.func
}

