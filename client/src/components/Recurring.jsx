import React from 'react'
import { RecurringList } from './RecurringList'
import { AddRecurringTransaction } from './AddRecurringTransaction'

export const Recurring = () => {
    return (
        <div>
            <RecurringList />
            <AddRecurringTransaction />
        </div>
    )
}

