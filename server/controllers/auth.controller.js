import UserModel from "../models/user.model.js";
import { getToken } from "../utils/token.js";

export const googleAuth = async (req, res) => {
  try {
    const { name, email } = req.body;
    let user = await UserModel.findOne({ email });
    if (!user) {
      user = new UserModel({ name, email });
      await user.save();
    }
    const token = getToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.status(200).json({ message: "Authentication successful", user });
  } catch (error) {
    console.error("Error in Google Auth:", error);
    res
      .status(500)
      .json({ message: `  Internal server error: ${error.message}` });
  }
};

export const logout = async (req, res) => {
  try {
    await res.clearCookie("token");
    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    console.error("Error in Logout:", error);
    res
      .status(500)
      .json({ message: `Internal server error: ${error.message}` });
  }
};
