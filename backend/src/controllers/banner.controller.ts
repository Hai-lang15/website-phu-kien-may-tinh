
import { Request, Response } from "express";
import Banner from "../models/Banner";

// Danh sách banner
export const getBanners = async (req: Request, res: Response) => {
    try {
        const banners = await Banner.find({ status: true }).sort({ createdAt: -1 });

        res.status(200).json({ success: true, total: banners.length, data: banners });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi lấy banner" });
    }
};

// Chi tiết banner
export const getBannerById = async (req: Request, res: Response) => {
    try {
        const banner = await Banner.findById(req.params.id);

        if (!banner) {
            res.status(404).json({ success: false, message: "Không tìm thấy banner" });
            return;
        }

        res.status(200).json({ success: true, data: banner });
    } catch (error) {
        res.status(400).json({ success: false, message: "ID không hợp lệ" });
    }
};

// Thêm banner
export const createBanner = async (req: Request, res: Response) => {
    try {
        const banner = await Banner.create(req.body);

        res.status(201).json({
            success: true,
            message: "Thêm banner thành công",
            data: banner
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000 ? "Slug đã tồn tại" : error.message
        });
    }
};

// Cập nhật banner
export const updateBanner = async (req: Request, res: Response) => {
    try {
        const banner = await Banner.findById(req.params.id);

        if (!banner) {
            res.status(404).json({ success: false, message: "Không tìm thấy banner" });
            return;
        }

        Object.assign(banner, req.body);
        await banner.save();

        res.status(200).json({
            success: true,
            message: "Cập nhật banner thành công",
            data: banner
        });
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.code === 11000 ? "Slug đã tồn tại" : error.message
        });
    }
};

// Xóa banner
export const deleteBanner = async (req: Request, res: Response) => {
    try {
        const banner = await Banner.findByIdAndDelete(req.params.id);

        if (!banner) {
            res.status(404).json({ success: false, message: "Không tìm thấy banner" });
            return;
        }

        res.status(200).json({ success: true, message: "Xóa banner thành công" });
    } catch (error) {
        res.status(500).json({ success: false, message: "Lỗi xóa banner" });
    }
};
