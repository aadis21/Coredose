"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminController_1 = require("../controllers/adminController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
router.route('/users').get(authMiddleware_1.protect, authMiddleware_1.superadmin, adminController_1.getAllUsers);
router.route('/users/:id').delete(authMiddleware_1.protect, authMiddleware_1.superadmin, adminController_1.deleteUser);
router.route('/users/:id/role').put(authMiddleware_1.protect, authMiddleware_1.superadmin, adminController_1.updateUserRole);
exports.default = router;
