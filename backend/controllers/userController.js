const { use } = require("react");
const User = require("../models/User");

exports.createTestUser = async (req, res) => {
  try {
    const testUser = new User({
      phone: "9876543210",
      otp: "123456",
      isVerified: false,
    });

    const savedUser = await testUser.save();

    res.status(201).json({
      message: "Test user saved successfully",
      user: savedUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving test user",
      error: error.message,
    });
  }
};

exports.sendOtp = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        message: "Phone number is required",
      });
    }

    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    let user = await User.findOne({ phone });

    if (user) {
      user.otp = generatedOtp;
      user.isVerified = false;
      await user.save();
    } else {
      user = new User({
        phone,
        otp: generatedOtp,
        isVerified: false,
      });
      await user.save();
    }

    res.status(200).json({
      message: "OTP generated successfully",
      phone,
      otp: generatedOtp,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error sending OTP",
      error: error.message,
    });
  }
};



exports.verifyOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;  

    if(!phone || !otp){
      return res.status(400).json({
        message: "Phone  and OTP are required",
      });
    }
    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    user.isVerified = true;
    user.otp = null;
    await user.save();

    res.status(200).json({
      message: "OTP verified successfully",
      user:{
        phone : user.phone,
        isVerified : user.isVerified,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error verifying OTP",
      error: error.message,
    });
  }
};
