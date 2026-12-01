
import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export interface IBanner extends Document {
    title: string;
    slug: string;
    image: string;
    link: string;
    position: string;
    status: boolean;
}

const bannerSchema = new Schema<IBanner>(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true
        },
        image: {
            type: String,
            required: true
        },
        link: {
            type: String,
            default: "/products"
        },
        position: {
            type: String,
            default: "home"
        },
        status: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

bannerSchema.pre("validate", function () {
    if (this.isModified("title")) {
        this.slug = slugify(this.title, {
            lower: true,
            strict: true,
            locale: "vi"
        });
    }
});

const Banner = mongoose.model<IBanner>("Banner", bannerSchema);

export default Banner;
