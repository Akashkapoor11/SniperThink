const User = require('../models/User');

/**
 * POST /api/interest
 * Saves a user's name, email and selected strategy step to the database.
 * Called when a visitor clicks "I'm Interested" on a strategy step card.
 */
function submitInterest(req, res) {
  try {
    const { name, email, step } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const user = User.create(name, email);

    return res.status(201).json({
      message: 'Interest submitted successfully! We will reach out to you soon.',
      userId: user.id,
      step: step || null,
    });
  } catch (err) {
    console.error('Interest error:', err);
    return res.status(500).json({ error: 'Failed to save interest' });
  }
}

module.exports = { submitInterest };
