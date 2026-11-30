import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
      type:String,
      required: [true, "Name is required"],
      unique: true,
    },
    description: {
      type:String,
    },
  },
  { timestamps: true },
);

const Category = mongoose.model("categories", categorySchema);
export default Category;
