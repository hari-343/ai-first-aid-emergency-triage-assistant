// controllers/profileController.js
// Handles viewing and updating the logged-in user's profile information

const User = require("../models/User");

/**
 * @desc    Get logged-in user's full profile
 * @route   GET /api/profile
 * @access  Private
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update logged-in user's profile
 * @route   PUT /api/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }

    // Update only allowed fields
    const updatableFields = [
      "name",
      "age",
      "gender",
      "phone",
      "bloodGroup",
      "allergies",
      "chronicConditions",
      "emergencyContactName",
      "emergencyContactPhone",
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    });

    // Allow password change if a new password is provided
    if (req.body.password) {
      user.password = req.body.password; // will be hashed by pre-save hook
    }

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      age: updatedUser.age,
      gender: updatedUser.gender,
      phone: updatedUser.phone,
      bloodGroup: updatedUser.bloodGroup,
      allergies: updatedUser.allergies,
      chronicConditions: updatedUser.chronicConditions,
      emergencyContactName: updatedUser.emergencyContactName,
      emergencyContactPhone: updatedUser.emergencyContactPhone,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProfile, updateProfile };
