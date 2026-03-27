const express = require('express');
const auth = require('../middleware/auth');
const Activity = require('../models/Activity');
const Note = require('../models/Note');
const PracticeTest = require('../models/PracticeTest');
const Conversation = require('../models/Conversation');
const router = express.Router();

// GET /api/dashboard/stats
router.get('/stats', auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const [notesCount, testsCount, chatsCount, activities] = await Promise.all([
      Note.countDocuments({ userId }),
      PracticeTest.countDocuments({ userId }),
      Conversation.countDocuments({ userId }),
      Activity.find({ userId }).sort({ createdAt: -1 }).limit(10),
    ]);

    res.json({
      stats: {
        notesCreated: notesCount,
        testsCompleted: testsCount,
        chatSessions: chatsCount,
        interviewSessions: await Activity.countDocuments({ userId, category: 'interview' }),
      },
      recentActivity: activities,
      weeklyData: [
        { day: 'Mon', activity: 4 },
        { day: 'Tue', activity: 7 },
        { day: 'Wed', activity: 3 },
        { day: 'Thu', activity: 8 },
        { day: 'Fri', activity: 6 },
        { day: 'Sat', activity: 9 },
        { day: 'Sun', activity: 5 },
      ],
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
