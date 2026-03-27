const express = require('express');
const auth = require('../middleware/auth');
const Note = require('../models/Note');
const Conversation = require('../models/Conversation');
const PracticeTest = require('../models/PracticeTest');
const Activity = require('../models/Activity');
const router = express.Router();

// ─────────── AI Notes Generator ───────────
router.post('/notes', auth, async (req, res) => {
  try {
    const { topic, subject } = req.body;
    // Mock AI response (replace with Python AI service call)
    const generatedContent = `# ${topic}\n\n## Overview\n${topic} is a fundamental concept in ${subject || 'this field'}.\n\n## Key Points\n- Point 1: Core understanding of ${topic}\n- Point 2: Practical applications\n- Point 3: Common misconceptions\n\n## Detailed Explanation\nThis section provides an in-depth look at ${topic}, covering the essential theories and frameworks.\n\n## Summary\n${topic} is essential for building a strong foundation. Practice regularly for best results.`;

    const note = await Note.create({
      userId: req.user._id,
      topic,
      subject: subject || 'General',
      content: generatedContent,
      summary: `AI-generated notes on ${topic}`,
    });

    await Activity.create({
      userId: req.user._id,
      action: `Generated notes on "${topic}"`,
      category: 'notes',
      metadata: { noteId: note._id },
    });

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate notes' });
  }
});

// ─────────── AI Chatbot ───────────
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, conversationId, subject } = req.body;

    let conversation;
    if (conversationId) {
      conversation = await Conversation.findById(conversationId);
    }

    if (!conversation) {
      conversation = await Conversation.create({
        userId: req.user._id,
        subject: subject || 'General',
        title: message.substring(0, 50),
        messages: [],
      });
    }

    conversation.messages.push({ role: 'user', content: message });

    // Mock AI response
    const aiResponse = `Great question about "${message.substring(0, 30)}..."! Here's a detailed explanation:\n\n1. **Core Concept**: This relates to fundamental principles in ${subject || 'this subject'}.\n2. **Key Insight**: Understanding the underlying theory helps build practical skills.\n3. **Practice Tip**: Try working through examples to solidify your understanding.\n\nWould you like me to explain any part in more detail?`;

    conversation.messages.push({ role: 'assistant', content: aiResponse });
    await conversation.save();

    await Activity.create({
      userId: req.user._id,
      action: 'Chat session',
      category: 'chat',
      metadata: { conversationId: conversation._id },
    });

    res.json({ response: aiResponse, conversationId: conversation._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to process chat' });
  }
});

// ─────────── Question Paper Generator ───────────
router.post('/questions', auth, async (req, res) => {
  try {
    const { subject, topic, difficulty, count } = req.body;
    const numQuestions = count || 5;

    // Mock AI response
    const questions = Array.from({ length: numQuestions }, (_, i) => ({
      question: `Sample ${difficulty || 'medium'} question ${i + 1} about ${topic} in ${subject}?`,
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      answer: 'Option A',
      explanation: `This is because the concept of ${topic} follows specific principles in ${subject}.`,
    }));

    const test = await PracticeTest.create({
      userId: req.user._id,
      subject,
      topic,
      difficulty: difficulty || 'medium',
      questions,
    });

    await Activity.create({
      userId: req.user._id,
      action: `Generated ${numQuestions} questions on "${topic}"`,
      category: 'practice',
      metadata: { testId: test._id },
    });

    res.json(test);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate questions' });
  }
});

// ─────────── Skill Gap Analyzer ───────────
router.post('/skills', auth, async (req, res) => {
  try {
    const { answers } = req.body;
    // Mock skill analysis
    const analysis = {
      skills: {
        'Problem Solving': 78,
        'Critical Thinking': 65,
        'Data Analysis': 82,
        'Communication': 70,
        'Technical Knowledge': 85,
        'Creativity': 60,
      },
      gaps: ['Critical Thinking', 'Creativity'],
      recommendations: [
        { skill: 'Critical Thinking', action: 'Practice logical reasoning puzzles daily', priority: 'high' },
        { skill: 'Creativity', action: 'Work on open-ended projects', priority: 'medium' },
      ],
      overallScore: 73,
    };

    await Activity.create({
      userId: req.user._id,
      action: 'Completed skill analysis',
      category: 'skills',
      metadata: analysis,
    });

    res.json(analysis);
  } catch (err) {
    res.status(500).json({ error: 'Failed to analyze skills' });
  }
});

// ─────────── Coding Assistant ───────────
router.post('/code', auth, async (req, res) => {
  try {
    const { code, language, action } = req.body;
    // Mock response
    const responses = {
      debug: `**Bug Found:**\nThe issue appears to be in your logic. Here's the fix:\n\n\`\`\`${language || 'javascript'}\n// Fixed version\n${code || '// Your corrected code here'}\n\`\`\`\n\n**Explanation:** The original code had a logical error that caused unexpected behavior.`,
      explain: `**Code Explanation:**\nThis code performs the following:\n1. It defines the main logic\n2. Processes the input data\n3. Returns the computed result\n\nThe time complexity is O(n) and space complexity is O(1).`,
      optimize: `**Optimized Version:**\n\`\`\`${language || 'javascript'}\n// Optimized code\n${code || '// Your optimized code here'}\n\`\`\`\n\n**Improvements:** Reduced time complexity and eliminated redundant operations.`,
    };

    await Activity.create({
      userId: req.user._id,
      action: `Code ${action || 'debug'} request`,
      category: 'code',
    });

    res.json({ result: responses[action] || responses.debug });
  } catch (err) {
    res.status(500).json({ error: 'Failed to process code' });
  }
});

// ─────────── Mock Interview ───────────
router.post('/interview', auth, async (req, res) => {
  try {
    const { role, difficulty, domain } = req.body;
    // Mock interview questions
    const questions = [
      { id: 1, question: `Tell me about yourself and your interest in ${role || 'this role'}.`, type: 'behavioral' },
      { id: 2, question: `What is your experience with ${domain || 'this domain'}?`, type: 'technical' },
      { id: 3, question: `How would you handle a challenging project deadline?`, type: 'situational' },
      { id: 4, question: `Explain a complex concept from ${domain || 'your field'} in simple terms.`, type: 'technical' },
      { id: 5, question: `Where do you see yourself in 5 years?`, type: 'behavioral' },
    ];

    await Activity.create({
      userId: req.user._id,
      action: `Started mock interview for ${role || 'General'} role`,
      category: 'interview',
    });

    res.json({ questions, role, difficulty, domain });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate interview' });
  }
});

// POST /api/ai/interview/feedback
router.post('/interview/feedback', auth, async (req, res) => {
  try {
    const { answers } = req.body;
    // Mock feedback
    const feedback = {
      overallScore: 72,
      strengths: ['Good communication', 'Strong technical knowledge'],
      weaknesses: ['Could improve on specific examples', 'More structured answers needed'],
      tips: [
        'Use the STAR method for behavioral questions',
        'Provide specific metrics and outcomes',
        'Practice with a timer to manage answer length',
      ],
    };

    res.json(feedback);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate feedback' });
  }
});

module.exports = router;
