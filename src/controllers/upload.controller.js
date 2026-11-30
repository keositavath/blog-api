import cloudinary from "../configs/cloudinary.js";

export const uploadImage = async (req, res) => {
  try {
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "upload", resource_type: "image" },
        (err, uploadedImage) => {
          if (err) {
            reject(err);
            return;
          }
          resolve(uploadedImage)
        },
      );
      stream.end(req.file.buffer)
    });
    res.status(201).json({
        message:"image uploaded successfully",
        image:{
            url:result.secure_url,
            publicId:result.public_id
        }

    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
