import express from 'express';
import { UploadController } from '../controllers/upload.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { uploadMiddleware } from '../middleware/upload.middleware';

const router = express.Router();
const uploadController = new UploadController();

// All routes require authentication
router.use(authMiddleware);

// File upload routes
router.post('/project-files', uploadMiddleware.array('files', 10), uploadController.uploadProjectFiles);
router.post('/process-files', uploadController.processFiles);
router.get('/extraction-status/:jobId', uploadController.getExtractionStatus);

export default router;