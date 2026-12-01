import { Request, Response } from "express";
import Banner from "../models/Banner";
import Product from "../models/Product";
import Category from "../models/Category";
import Blog from "../models/Blog";

export const getHome = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [banners, newProducts, bestSelling, promotions, categories, latestBlogs] =
      await Promise.all([
        Banner.find({ status: true }).sort({ createdAt: -1 }).limit(3).lean(),
        Product.find({ status: true })
          .populate("category", "name slug")
          .sort({ createdAt: -1 })
          .limit(8)
          .lean(),
        Product.find({ status: true })
          .populate("category", "name slug")
          .sort({ soldCount: -1, createdAt: -1 })
          .limit(8)
          .lean(),
        Product.find({
          status: true,
          salePrice: { $gt: 0 },
          $expr: { $lt: ["$salePrice", "$price"] }
        })
          .populate("category", "name slug")
          .sort({ createdAt: -1 })
          .limit(8)
          .lean(),
        Category.find({ status: true }).sort({ createdAt: -1 }).lean(),
        Blog.find({ status: true }).sort({ createdAt: -1 }).limit(4).lean()
      ]);

    res.status(200).json({
      success: true,
      data: { banners, newProducts, bestSelling, promotions, categories, latestBlogs }
    });
  } catch (error) {
    console.error("[GET /api/home] Lỗi truy vấn MongoDB:", error);
    res.status(500).json({
      success: false,
      message: "Không thể tải dữ liệu trang chủ",
      error: error instanceof Error ? error.message : String(error)
    });
  }
};
