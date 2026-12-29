import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    description: {
      type: String
    },
    image: {
      type: String
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },
    attributes: {
      type: mongoose.Schema.Types.Mixed,
      default: undefined
    }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
