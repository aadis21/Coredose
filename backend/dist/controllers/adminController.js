"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserRole = exports.deleteUser = exports.getAllUsers = void 0;
const User_1 = __importDefault(require("../models/User"));
// @desc    Get all users (Superadmin only)
// @route   GET /api/admin/users
// @access  Private/Superadmin
const getAllUsers = async (req, res) => {
    const users = await User_1.default.find({}).select('-passwordHash');
    res.json(users);
};
exports.getAllUsers = getAllUsers;
// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Superadmin
const deleteUser = async (req, res) => {
    const user = await User_1.default.findById(req.params.id);
    if (user) {
        if (user.role === 'superadmin') {
            res.status(400).json({ message: 'Cannot delete superadmin user' });
            return;
        }
        await User_1.default.findByIdAndDelete(user._id);
        res.json({ message: 'User removed' });
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
};
exports.deleteUser = deleteUser;
// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Superadmin
const updateUserRole = async (req, res) => {
    const user = await User_1.default.findById(req.params.id);
    if (user) {
        user.role = req.body.role || user.role;
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            firstName: updatedUser.firstName,
            role: updatedUser.role,
        });
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
};
exports.updateUserRole = updateUserRole;
