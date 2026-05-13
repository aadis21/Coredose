import { Request, Response } from 'express';
import Coupon from '../models/Coupon';

export const validateCoupon = async (req: Request, res: Response) => {
  const { code } = req.body;
  const coupon = await Coupon.findOne({ code: code.toUpperCase() });

  if (coupon && coupon.isActive && new Date() < coupon.expiryDate) {
    res.json({ discountPercentage: coupon.discountPercentage });
  } else {
    res.status(400).json({ message: 'Invalid or expired coupon' });
  }
};
