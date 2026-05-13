import express from 'express';
import { validateCoupon } from '../controllers/couponController';

const router = express.Router();

router.post('/validate', validateCoupon);

export default router;
