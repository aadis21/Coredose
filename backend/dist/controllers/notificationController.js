"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.markAsRead = exports.getUserNotifications = void 0;
const Notification_1 = __importDefault(require("../models/Notification"));
const getUserNotifications = async (req, res) => {
    const notifications = await Notification_1.default.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(notifications);
};
exports.getUserNotifications = getUserNotifications;
const markAsRead = async (req, res) => {
    const notification = await Notification_1.default.findById(req.params.id);
    if (notification && notification.user.toString() === req.user._id.toString()) {
        notification.isRead = true;
        await notification.save();
        res.json({ message: 'Notification marked as read' });
    }
    else {
        res.status(404).json({ message: 'Notification not found or unauthorized' });
    }
};
exports.markAsRead = markAsRead;
