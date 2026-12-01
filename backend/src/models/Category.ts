
import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export interface ICategory extends Document {
    name: string;
    slug: string;
    description?: string;
    image?: string;
    status: boolean;
}

const categorySchema = new Schema<ICategory>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true
        },
        description: {
            type: String,
            default: ""
        },
        image: {
            type: String,
            default: ""
        },
        status: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

categorySchema.pre("validate", function () {
    if (this.isModified("name")) {
        this.slug = slugify(this.name, {
            lower: true,
            strict: true,
            locale: "vi"
        });
    }
});

const Category = mongoose.model<ICategory>(
    "Category",
    categorySchema
);

export default Category;
