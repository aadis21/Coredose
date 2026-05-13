"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCoupon = void 0;
const Coupon_1 = __importDefault(require("../models/Coupon"));
const validateCoupon = async (req, res) => {
    const { code } = req.body;
    const coupon = await Coupon_1.default.findOne({ code: code.toUpperCase() });
    if (coupon && coupon.isActive && new Date() < coupon.expiryDate) {
        res.json({ discountPercentage: coupon.discountPercentage });
    }
    else {
        res.status(400).json({ message: 'Invalid or expired coupon' });
    }
};
exports.validateCoupon = validateCoupon;
