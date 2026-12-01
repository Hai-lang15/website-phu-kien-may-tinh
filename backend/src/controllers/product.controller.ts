
import { Request, Response } from "express";
import Product from "../models/Product";
import mongoose from "mongoose";

// Lấy danh sách và tìm kiếm sản phẩm
export const getProducts = async (req: Request, res: Response) => {
    try {
        const { search, category } = req.query;

        const filter: any = { status: true };

        if (search) {
            filter.name = {
                $regex: String(search),
                $options: "i"
            };
        }

        if (category) {
            filter.category = category;
        }

        const products = await Product.find(filter)
            .populate("category", "name slug")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: products.length,
            data: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Lỗi lấy danh sách sản phẩm"
        });
    }
};

// Chi tiết sản phẩm theo ID
export const getProductById = async (req: Request, res: Response) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            res.status(400).json({ success: false, message: "ID không hợp lệ" });
            return;
        }

        const product = await Product.findById(req.params.id)
            .populate("category", "name slug");

        if (!product) {
            res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });
            return;
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi lấy sản phẩm" });
    }
};

// Chi tiết sản phẩm theo slug
export const getProductBySlug = async (req: Request, res: Response) => {
    try {
        const product = await Product.findOne({ slug: req.params.slug })
            .populate("category", "name slug");

        if (!product) {
            res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });
            return;
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi lấy sản phẩm" });
    }
};

// Thêm sản phẩm
export const createProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Thêm sản phẩm thành công",
            data: product
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000 ? "Slug đã tồn tại" : error.message
        });
    }
};

// Cập nhật sản phẩm
export const updateProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });
            return;
        }

        Object.assign(product, req.body);
        await product.save();

        res.status(200).json({
            success: true,
            message: "Cập nhật sản phẩm thành công",
            data: product
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000 ? "Slug đã tồn tại" : error.message
        });
    }
};

// Xóa sản phẩm
export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            res.status(404).json({ success: false, message: "Không tìm thấy sản phẩm" });
            return;
        }

        res.status(200).json({ success: true, message: "Xóa sản phẩm thành công" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi xóa sản phẩm" });
    }
};
