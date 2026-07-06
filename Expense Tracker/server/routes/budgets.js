import express from 'express';
import Budget from '../models/Budget.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Get all budgets
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { month, year, period } = req.query;
    let query = { user: req.user.userId };
    
    // Sanitize and validate query parameters
    if (month && !isNaN(parseInt(month))) {
      query.month = parseInt(month);
    }
    if (year && !isNaN(parseInt(year))) {
      query.year = parseInt(year);
    }
    if (period && typeof period === 'string' && ['monthly', 'yearly', 'weekly'].includes(period)) {
      query.period = period;
    }

    const budgets = await Budget.find(query);
    res.json(budgets);
  } catch (error) {
    console.error('Error fetching budgets:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create or update budget
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { category, amount, period, month, year } = req.body;

    if (!category || !amount) {
      return res.status(400).json({ message: 'Category and amount are required' });
    }

    const currentDate = new Date();
    const budgetData = {
      user: req.user.userId,
      category,
      amount,
      period: period || 'monthly',
      month: month || currentDate.getMonth() + 1,
      year: year || currentDate.getFullYear()
    };

    const existingBudget = await Budget.findOne(budgetData);
    
    if (existingBudget) {
      existingBudget.amount = amount;
      await existingBudget.save();
      return res.json(existingBudget);
    }

    const budget = new Budget(budgetData);
    await budget.save();
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete budget
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({ _id: req.params.id, user: req.user.userId });

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    res.json({ message: 'Budget deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
