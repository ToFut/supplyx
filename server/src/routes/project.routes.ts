import express from 'express';
import { ProjectController } from '../controllers/project.controller';
import { authMiddleware, requireRole } from '../middleware/auth.middleware';

const router = express.Router();
const projectController = new ProjectController();

// All routes require authentication
router.use(authMiddleware);

// Project CRUD operations
router.post('/', projectController.createProject);
router.get('/', projectController.getProjects);
router.get('/:id', projectController.getProject);
router.put('/:id', projectController.updateProject);
router.delete('/:id', projectController.deleteProject);

// Project workflow operations
router.post('/:id/start-extraction', projectController.startExtraction);
router.post('/:id/find-suppliers', projectController.findSuppliers);
router.post('/:id/select-suppliers', projectController.selectSuppliers);
router.post('/:id/create-orders', projectController.createOrders);

export default router;