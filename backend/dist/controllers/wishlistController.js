"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeFromWishlist = exports.addToWishlist = exports.getWishlist = void 0;
const User_1 = __importDefault(require("../models/User"));
const getWishlist = async (req, res) => {
    const user = await User_1.default.findById(req.user._id).populate('wishlist');
    if (user) {
        res.json(user.wishlist);
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
};
exports.getWishlist = getWishlist;
const addToWishlist = async (req, res) => {
    const { productId } = req.body;
    const user = await User_1.default.findById(req.user._id);
    if (user) {
        if (!user.wishlist.includes(productId)) {
            user.wishlist.push(productId);
            await user.save();
        }
        res.status(200).json({ message: 'Added to wishlist', wishlist: user.wishlist });
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
};
exports.addToWishlist = addToWishlist;
const removeFromWishlist = async (req, res) => {
    const { productId } = req.params;
    const user = await User_1.default.findById(req.user._id);
    if (user) {
        user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
        await user.save();
        res.status(200).json({ message: 'Removed from wishlist', wishlist: user.wishlist });
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
};
exports.removeFromWishlist = removeFromWishlist;
