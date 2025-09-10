import express from 'express';
import { ChatController } from '../controllers/chat.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = express.Router();
const chatController = new ChatController();

// All routes require authentication
router.use(authMiddleware);

// Chat operations
router.post('/message', chatController.sendMessage);
router.get('/messages/:projectId', chatController.getMessages);
router.get('/ai-response', chatController.getAIResponse);

export default router;