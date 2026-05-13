import express from 'express';
import { getAllUsers, deleteUser, updateUserRole } from '../controllers/adminController';
import { protect, superadmin } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/users').get(protect, superadmin, getAllUsers);
router.route('/users/:id').delete(protect, superadmin, deleteUser);
router.route('/users/:id/role').put(protect, superadmin, updateUserRole);

export default router;
