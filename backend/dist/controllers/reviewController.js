"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProductReview = void 0;
const Review_1 = __importDefault(require("../models/Review"));
const Product_1 = __importDefault(require("../models/Product"));
const createProductReview = async (req, res) => {
    const { rating, comment, productId } = req.body;
    const product = await Product_1.default.findById(productId);
    if (product) {
        const alreadyReviewed = await Review_1.default.findOne({ user: req.user._id, product: productId });
        if (alreadyReviewed) {
            res.status(400).json({ message: 'Product already reviewed' });
            return;
        }
        const review = await Review_1.default.create({
            user: req.user._id,
            product: productId,
            rating: Number(rating),
            comment,
        });
        // Update product overall rating
        const allReviews = await Review_1.default.find({ product: productId });
        product.numReviews = allReviews.length;
        product.ratings = allReviews.reduce((acc, item) => item.rating + acc, 0) / allReviews.length;
        await product.save();
        res.status(201).json(review);
    }
    else {
        res.status(404).json({ message: 'Product not found' });
    }
};
exports.createProductReview = createProductReview;
