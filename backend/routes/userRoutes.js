const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/test-user", userController.createTestUser);
router.post("/send-otp", userController.sendOtp);
router.post("/verify-otp", userController.verifyOtp);

module.exports = router;