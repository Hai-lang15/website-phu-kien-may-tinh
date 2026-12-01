
import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export interface IBlog extends Document {
    title: string;
    slug: string;
    image: string;
    summary: string;
    content: string;
    author: string;
    status: boolean;
}

const blogSchema = new Schema<IBlog>(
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
            default: ""
        },
        summary: {
            type: String,
            required: true
        },
        content: {
            type: String,
            required: true
        },
        author: {
            type: String,
            default: "Admin"
        },
        status: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

blogSchema.pre("validate", function () {
    if (this.isModified("title")) {
        this.slug = slugify(this.title, {
            lower: true,
            strict: true,
            locale: "vi"
        });
    }
});

const Blog = mongoose.model<IBlog>("Blog", blogSchema);

export default Blog;
