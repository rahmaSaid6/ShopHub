import mongoose from "mongoose";

// Collection: products
// Data types used: Text (name, description, category, condition), Number (price, discount, quantity, finalPrice),
// Boolean (featured, inStock), Date (releaseDate, createdAt)
const ProductSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    category: { type: String, default: "Electronics" },
    condition: { type: String, default: "New" },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 }, // percent
    quantity: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    image: { type: String, default: "" }, // file name of the picture inside the uploads folder
    releaseDate: { type: Date, default: Date.now },
    finalPrice: { type: Number, default: 0 }, // calculated on the server
    inStock: { type: Boolean, default: false }, // calculated on the server
  },
  { timestamps: true }
);

const ProductModel = mongoose.model("products", ProductSchema);

export default ProductModel;
