import mongoose from "mongoose";


const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 5,
    },
    description: {
      type: String,
    },
    Category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "categories",
      required: true,
    },
    image: {
      type: String,
    },
    create_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
  },
  { timestamps:true},
);
const Post = mongoose.model("posts",postSchema);
export default Post;
