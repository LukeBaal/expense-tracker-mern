const { db } = require('../server');
const moment = require('moment');
const { v4 } = require('uuid');

// @desc    Get all transactions
// @route   GET /api/v1/transactions
// @access  Public
exports.getTransactions = async (req, res, next) => {
  try {
    const weeks = Number(req.query.weeks) || 0;
    const months = Number(req.query.months) || 0;

    const start = moment().subtract({
      months,
      weeks
    });

    let transactions = await db.find({
      selector: { date: { $gte: start.toDate() }, frequencyUnit: { $exists: false } },
      sort: ['date']
    });

    transactions = await transactions.docs;

    transactions = transactions.map(transaction => ({
      ...transaction,
      event_id: transaction._id
    }));

    let recurring = await db.find({
      selector: {frequencyUnit: { $exists: true } },
      sort: ['date']
    });
    recurring = await recurring.docs;

    const today = moment();
    recurring = recurring.reduce((acc, transaction) => {
      const date = moment(transaction.date);
      const unit = transaction.frequencyUnit.slice(0, -1).toLowerCase();
      
      if (date.isBefore(start)) {
        date.set(unit, start.get(unit));
      }

      const events = [{
        ...transaction,
        event_id: v4(),
        date: date.toDate()
      }];
      date.add(1, unit);
      while (date.isBefore(today)) {
        events.push({
          ...transaction,
          event_id: v4(),
          date: date.toDate()
        });
        date.add(1, unit);
      }
      return acc.concat(events.filter(event => moment(event.date).isBetween(start, today)));
    }, []);

    return res.status(200).json({
      success: true,
      count: transactions.length + recurring.length,
      data: transactions.concat(recurring).sort((a, b) => new Date(a.date) - new Date(b.date))
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Get all recurring transactions
// @route   GET /api/v1/transactions/recurring
// @access  Public
exports.getRecurringTransactions = async (req, res, next) => {
  try {
    let recurring = await db.find({
      selector: {frequencyUnit: { $exists: true } },
      sort: ['date']
    });
    recurring = await recurring.docs;

    return res.status(200).json({
      success: true,
      count: recurring.length,
      data: recurring
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Add transaction
// @route   POST /api/v1/transactions
// @access  Public
exports.addTransaction = async (req, res, next) => {
  try {
    const { text, frequencyValue, frequencyUnit, amount, date } = req.body;
    const newTransaction = {
      _id: v4(),
      text,
      frequencyValue,
      frequencyUnit,
      amount,
      date: date || Date.now(),
      createdAt: Date.now()
    };

    let transaction = await db.put(newTransaction);

    // Pouch only returns the status, _id, and _rev, so query for the new document and return it
    transaction = await db.get(transaction.id);

    return res.status(201).json({
      success: true,
      data: transaction
    });
  } catch (err) {
    console.log(err);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(val => val.message);

      return res.status(400).json({
        success: false,
        error: messages
      });
    } else {
      console.log(`${err}`.red);
      return res.status(500).json({
        success: false,
        error: 'Server Error'
      });
    }
  }
};

// @desc    Delete transaction
// @route   DELETE /api/v1/transactions/:id
// @access  Public
exports.deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await db.get(req.params.id);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'No transaction found'
      });
    }

    await db.remove(transaction);

    return res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};
