
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { UserModel } = require("./model/UserModel");

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB connected!");

    // Enter your registered email
    const email = "kavya20261113@gmail.com";

    // Set your new password here
    const newPassword = "ChangeMe@12345";

    const user = await UserModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      console.log("User not found!");
      return;
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 12);

    // Update password
    user.password = hashedPassword;
    await user.save();

    console.log("Password reset successfully!");
    console.log("You can now log in with your new password.");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

resetPassword();
