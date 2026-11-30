import Post from "../models/Post.js";

export const create = async (req, res) => {
  try {
    const result = await Post.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product craeted successfully!",
      result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getAll = async (req, res) => {
  try {
    const result = await Post.find()
      .populate("Category", "name")
      .populate("create_by", "username email");
    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const getOne = async (req, res) => {
  try {
    const result = await Post.findById(req.params.id);
    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const update = async (req, res) => {
  try {
    const result = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

export const remove = async (req, res) => {
  try {
    await Post.findOneAndDelete(req.params.id);
    res.status(204).json({
      success: true,
      result: [],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
