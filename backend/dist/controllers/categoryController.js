"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategory = exports.getCategories = void 0;
const Category_1 = __importDefault(require("../models/Category"));
const getCategories = async (req, res) => {
    const categories = await Category_1.default.find({});
    res.json(categories);
};
exports.getCategories = getCategories;
const createCategory = async (req, res) => {
    const { name, slug, description, image } = req.body;
    const categoryExists = await Category_1.default.findOne({ slug });
    if (categoryExists) {
        res.status(400).json({ message: 'Category already exists' });
        return;
    }
    const category = await Category_1.default.create({ name, slug, description, image });
    res.status(201).json(category);
};
exports.createCategory = createCategory;
