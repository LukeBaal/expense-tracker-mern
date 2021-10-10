const express = require('express');
const router = express.Router();
const { getTransactions, getRecurringTransactions, addTransaction, deleteTransaction } = require('../controllers/transactions');

router
  .route('/')
  .get(getTransactions)
  .post(addTransaction);

router
  .route('/recurring')
  .get(getRecurringTransactions);

router
  .route('/:id')
  .delete(deleteTransaction);

module.exports = router;