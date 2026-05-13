import { Request, Response } from 'express';
import Category from '../models/Category';

export const getCategories = async (req: Request, res: Response) => {
  const categories = await Category.find({});
  res.json(categories);
};

export const createCategory = async (req: Request, res: Response) => {
  const { name, slug, description, image } = req.body;
  const categoryExists = await Category.findOne({ slug });

  if (categoryExists) {
    res.status(400).json({ message: 'Category already exists' });
    return;
  }

  const category = await Category.create({ name, slug, description, image });
  res.status(201).json(category);
};
