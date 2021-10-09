import React from 'react'
import PropTypes from 'prop-types'

export const Tab = props => {
    return (
        <li className={`nav-item ${props.activeTab === props.name ? 'active' : ''}`}>
            <button className="nav-item-link" onClick={() => props.setActiveTab(props.name)}>{props.name}</button>
        </li>
    )
}

Tab.propTypes = {
    name: PropTypes.string.isRequired,
    activeTab: PropTypes.string.isRequired,
    setActiveTab: PropTypes.func.isRequired
}
