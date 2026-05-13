import { Request, Response } from 'express';
import User from '../models/User';

// @desc    Get all users (Superadmin only)
// @route   GET /api/admin/users
// @access  Private/Superadmin
export const getAllUsers = async (req: Request, res: Response) => {
  const users = await User.find({}).select('-passwordHash');
  res.json(users);
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Superadmin
export const deleteUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);

  if (user) {
    if (user.role === 'superadmin') {
      res.status(400).json({ message: 'Cannot delete superadmin user' });
      return;
    }
    await User.findByIdAndDelete(user._id);
    res.json({ message: 'User removed' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Superadmin
export const updateUserRole = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.role = req.body.role || user.role;
    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      firstName: updatedUser.firstName,
      role: updatedUser.role,
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};
