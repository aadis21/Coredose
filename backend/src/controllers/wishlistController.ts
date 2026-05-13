import { Request, Response } from 'express';
import User from '../models/User';

export const getWishlist = async (req: any, res: Response) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  if (user) {
    res.json(user.wishlist);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

export const addToWishlist = async (req: any, res: Response) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);

  if (user) {
    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }
    res.status(200).json({ message: 'Added to wishlist', wishlist: user.wishlist });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

export const removeFromWishlist = async (req: any, res: Response) => {
  const { productId } = req.params;
  const user = await User.findById(req.user._id);

  if (user) {
    user.wishlist = user.wishlist.filter((id: any) => id.toString() !== productId);
    await user.save();
    res.status(200).json({ message: 'Removed from wishlist', wishlist: user.wishlist });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};
