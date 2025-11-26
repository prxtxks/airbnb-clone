const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const { protect } = require('../middleware/auth');

// Get all conversations for a user
router.get('/conversations', protect, async (req, res, next) => {
  try {
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { sender: req.user._id },
            { receiver: req.user._id },
          ],
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$conversationId',
          lastMessage: { $first: '$$ROOT' },
        },
      },
    ]);

    res.json({
      success: true,
      conversations,
    });
  } catch (error) {
    next(error);
  }
});

// Get messages for a conversation
router.get('/:conversationId', protect, async (req, res, next) => {
  try {
    const messages = await Message.find({
      conversationId: req.params.conversationId,
    })
      .populate('sender', 'name avatar')
      .populate('receiver', 'name avatar')
      .sort({ createdAt: 1 });

    res.json({
      success: true,
      messages,
    });
  } catch (error) {
    next(error);
  }
});

// Send a message
router.post('/', protect, async (req, res, next) => {
  try {
    const { conversationId, receiver, text } = req.body;

    const message = await Message.create({
      conversationId,
      sender: req.user._id,
      receiver,
      text,
    });

    const populatedMessage = await Message.findById(message._id)
      .populate('sender', 'name avatar')
      .populate('receiver', 'name avatar');

    res.status(201).json({
      success: true,
      message: populatedMessage,
    });
  } catch (error) {
    next(error);
  }
});

// Mark messages as read
router.put('/:conversationId/read', protect, async (req, res, next) => {
  try {
    await Message.updateMany(
      {
        conversationId: req.params.conversationId,
        receiver: req.user._id,
        isRead: false,
      },
      { isRead: true }
    );

    res.json({
      success: true,
      message: 'Messages marked as read',
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

