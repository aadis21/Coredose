"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
exports.users = [
    {
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@coredose.com',
        passwordHash: bcrypt_1.default.hashSync('admin123', 10),
        role: 'superadmin',
    },
    {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com',
        passwordHash: bcrypt_1.default.hashSync('password123', 10),
        role: 'customer',
    },
];
