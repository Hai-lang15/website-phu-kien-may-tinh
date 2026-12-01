
import { Request, Response } from "express";
import Category from "../models/Category";

// Lấy danh sách danh mục
export const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Category.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: categories
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Lỗi lấy danh sách danh mục"
        });
    }
};

// Lấy chi tiết danh mục theo ID
export const getCategoryById = async (req: Request, res: Response) => {
    try {
        const category = await Category.findById(req.params.id);

        if (!category) {
            res.status(404).json({
                success: false,
                message: "Không tìm thấy danh mục"
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "ID danh mục không hợp lệ"
        });
    }
};

// Lấy chi tiết danh mục theo slug
export const getCategoryBySlug = async (req: Request, res: Response) => {
    try {
        const category = await Category.findOne({
            slug: req.params.slug
        });

        if (!category) {
            res.status(404).json({
                success: false,
                message: "Không tìm thấy danh mục"
            });
            return;
        }

        res.status(200).json({
            success: true,
            data: category
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Lỗi lấy danh mục"
        });
    }
};

// Thêm danh mục
export const createCategory = async (req: Request, res: Response) => {
    try {
        const category = await Category.create(req.body);

        res.status(201).json({
            success: true,
            message: "Thêm danh mục thành công",
            data: category
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000
                ? "Slug danh mục đã tồn tại"
                : error.message
        });
    }
};

// Cập nhật danh mục
export const updateCategory = async (req: Request, res: Response) => {
    try {
        const category = await Category.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!category) {
            res.status(404).json({
                success: false,
                message: "Không tìm thấy danh mục"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Cập nhật thành công",
            data: category
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000
                ? "Slug danh mục đã tồn tại"
                : error.message
        });
    }
};

// Xóa danh mục
export const deleteCategory = async (req: Request, res: Response) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);

        if (!category) {
            res.status(404).json({
                success: false,
                message: "Không tìm thấy danh mục"
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: "Xóa danh mục thành công"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Lỗi xóa danh mục"
        });
    }
};
