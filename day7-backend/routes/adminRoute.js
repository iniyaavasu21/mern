
import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import Admin from "../model/Admin.js";
import cloudinary from "../config/cloudinary.js";
import { uploadSingleFile } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Validate MongoDB ID
function validateAdminId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({
      message: "Invalid admin ID",
    });
  }

  next();
}

// Upload image to Cloudinary
function uploadToCloudinary(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "admin_profiles",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    stream.end(buffer);
  });
}

// DELETE IMAGE FROM CLOUDINARY
async function deleteCloudinaryImage(publicId) {
  if (publicId) {
    await cloudinary.uploader.destroy(publicId);
  }
}

// ===================================
// POST - CREATE ADMIN
// ===================================

router.post("/", uploadSingleFile, async (req, res) => {
  let uploadedImage;

  try {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a profile photo",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingAdmin = await Admin.findOne({
      email: normalizedEmail,
    });

    if (existingAdmin) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    // Upload photo
    uploadedImage = await uploadToCloudinary(req.file.buffer);

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save in MongoDB
    const admin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      imageUrl: uploadedImage.secure_url,
      imagePublicId: uploadedImage.public_id,
    });

    return res.status(201).json({
      message: "Admin created successfully",
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        imageUrl: admin.imageUrl,
        imagePublicId: admin.imagePublicId,
      },
    });

  } catch (error) {
    if (uploadedImage?.public_id) {
      await deleteCloudinaryImage(uploadedImage.public_id).catch(
        console.error
      );
    }

    console.error("Create admin error:", error);

    return res.status(500).json({
      message: error.code === 11000
        ? "Email already exists"
        : "Failed to create admin",
    });
  }
});

// ===================================
// GET - ALL ADMINS
// ===================================

router.get("/", async (req, res) => {
  try {
    const admins = await Admin.find().select("-password");

    res.status(200).json(admins);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch admins",
    });
  }
});

// ===================================
// GET - ADMIN BY ID
// ===================================

router.get("/:id", validateAdminId, async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id)
      .select("-password");

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    res.status(200).json(admin);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch admin",
    });
  }
});

// ===================================
// PUT - UPDATE ADMIN
// ===================================

router.put("/:id", validateAdminId, uploadSingleFile, async (req, res) => {
  let uploadedImage;

  try {
    const { name, email, password } = req.body;

    const admin = await Admin.findById(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Name cannot be empty",
        });
      }
      admin.name = name.trim();
    }

    if (email !== undefined) {
      if (!email.trim()) {
        return res.status(400).json({
          message: "Email cannot be empty",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();

      const duplicate = await Admin.findOne({
        email: normalizedEmail,
        _id: { $ne: admin._id },
      });

      if (duplicate) {
        return res.status(409).json({
          message: "Email already exists",
        });
      }

      admin.email = normalizedEmail;
    }

    if (password) {
      if (password.length < 8) {
        return res.status(400).json({
          message: "Password must contain at least 8 characters",
        });
      }

      admin.password = await bcrypt.hash(password, 10);
    }

    // Replace photo only when a new one is selected
    if (req.file) {
      uploadedImage = await uploadToCloudinary(req.file.buffer);

      const oldPublicId = admin.imagePublicId;

      admin.imageUrl = uploadedImage.secure_url;
      admin.imagePublicId = uploadedImage.public_id;

      if (oldPublicId) {
        await deleteCloudinaryImage(oldPublicId);
      }
    }

    await admin.save();

    res.status(200).json({
      message: "Admin updated successfully",
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        imageUrl: admin.imageUrl,
        imagePublicId: admin.imagePublicId,
      },
    });

  } catch (error) {
    if (uploadedImage?.public_id) {
      await deleteCloudinaryImage(uploadedImage.public_id).catch(
        console.error
      );
    }

    console.error("Update admin error:", error);

    res.status(500).json({
      message: "Failed to update admin",
    });
  }
});

// ===================================
// DELETE - ADMIN
// ===================================

router.delete("/:id", validateAdminId, async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id);

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found",
      });
    }

    await Admin.findByIdAndDelete(req.params.id);

    if (admin.imagePublicId) {
      try {
        await deleteCloudinaryImage(admin.imagePublicId);
      } catch (imageError) {
        console.error("Cloudinary deletion error:", imageError);
      }
    }

    res.status(200).json({
      message: "Admin deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete admin",
    });
  }
});

export default router;
