import express from 'express';
import { SupplierController } from '../controllers/supplier.controller';
import { authMiddleware, requireRole } from '../middleware/auth.middleware';

const router = express.Router();
const supplierController = new SupplierController();

// All routes require authentication
router.use(authMiddleware);

// Supplier discovery and matching
router.post('/search', supplierController.searchSuppliers);
router.get('/match/:projectId', supplierController.getSupplierMatches);
router.post('/match/:projectId', supplierController.matchSuppliers);

// Supplier management (admin only)
router.get('/', requireRole(['admin']), supplierController.getAllSuppliers);
router.post('/', requireRole(['admin']), supplierController.createSupplier);
router.put('/:id', requireRole(['admin']), supplierController.updateSupplier);
router.delete('/:id', requireRole(['admin']), supplierController.deleteSupplier);

// Supplier profile (for suppliers)
router.get('/profile', requireRole(['supplier']), supplierController.getProfile);
router.put('/profile', requireRole(['supplier']), supplierController.updateProfile);

export default router;