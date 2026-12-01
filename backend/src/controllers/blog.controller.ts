
import { Request, Response } from "express";
import Blog from "../models/Blog";

// Danh sách bài viết
export const getBlogs = async (req: Request, res: Response) => {
    try {
        const blogs = await Blog.find({ status: true }).sort({ createdAt: -1 });

        res.status(200).json({ success: true, total: blogs.length, data: blogs });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi lấy bài viết" });
    }
};

// Chi tiết bài viết theo ID
export const getBlogById = async (req: Request, res: Response) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            res.status(404).json({ success: false, message: "Không tìm thấy bài viết" });
            return;
        }

        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        res.status(400).json({ success: false, message: "ID không hợp lệ" });
    }
};

// Chi tiết bài viết theo slug
export const getBlogBySlug = async (req: Request, res: Response) => {
    try {
        const blog = await Blog.findOne({ slug: req.params.slug, status: true });

        if (!blog) {
            res.status(404).json({ success: false, message: "Không tìm thấy bài viết" });
            return;
        }

        res.status(200).json({ success: true, data: blog });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi lấy bài viết" });
    }
};

// Thêm bài viết
export const createBlog = async (req: Request, res: Response) => {
    try {
        const blog = await Blog.create(req.body);

        res.status(201).json({
            success: true,
            message: "Thêm bài viết thành công",
            data: blog
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000 ? "Slug đã tồn tại" : error.message
        });
    }
};

// Cập nhật bài viết
export const updateBlog = async (req: Request, res: Response) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            res.status(404).json({ success: false, message: "Không tìm thấy bài viết" });
            return;
        }

        Object.assign(blog, req.body);
        await blog.save();

        res.status(200).json({
            success: true,
            message: "Cập nhật bài viết thành công",
            data: blog
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000 ? "Slug đã tồn tại" : error.message
        });
    }
};

// Xóa bài viết
export const deleteBlog = async (req: Request, res: Response) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);

        if (!blog) {
            res.status(404).json({ success: false, message: "Không tìm thấy bài viết" });
            return;
        }

        res.status(200).json({ success: true, message: "Xóa bài viết thành công" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi xóa bài viết" });
    }
};
