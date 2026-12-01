
import mongoose, { Schema, Document } from "mongoose";
import slugify from "slugify";

export interface IProduct extends Document {
    name: string;
    slug: string;
    category: mongoose.Types.ObjectId;
    image: string;
    price: number;
    salePrice?: number | null;
    description: string;
    stock: number;
    soldCount: number;
    isFeatured: boolean;
    status: boolean;
}

const productSchema = new Schema<IProduct>(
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
        category: {
            type: Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },
        image: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true,
            min: 0
        },
        salePrice: {
            type: Number,
            default: null,
            min: 0
        },
        description: {
            type: String,
            default: ""
        },
        stock: {
            type: Number,
            default: 0,
            min: 0
        },
        soldCount: {
            type: Number,
            default: 0,
            min: 0
        },
        isFeatured: {
            type: Boolean,
            default: false
        },
        status: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

productSchema.pre("validate", function () {
    if (this.isModified("name")) {
        this.slug = slugify(this.name, {
            lower: true,
            strict: true,
            locale: "vi"
        });
    }
});

const Product = mongoose.model<IProduct>(
    "Product",
    productSchema
);

export default Product;
