import { User } from "../modals/users.modal.js";

const createUser = async (req, res) => {
  try {
    const { username, emailId, password } = req.body || {};

    if (!username || !emailId || !password) {
      return res.status(400).json({
        success: false,
        message: "username, emailId and password are required",
      });
    }

    const normalizedEmail = String(emailId).trim().toLowerCase();
    const normalizedUsername = String(username).trim();

    const existingUser = await User.findOne({ emailId: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      username: normalizedUsername,
      emailId: normalizedEmail,
      password: String(password),
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        _id: user._id,
        username: user.username,
        emailId: user.emailId,
      },
    });
  } catch (error) {
    console.log("createUser error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { emailId, password } = req.body || {};

    if (!emailId || !password) {
      return res.status(400).json({
        success: false,
        message: "emailId and password are required",
      });
    }

    const normalizedEmail = String(emailId).trim().toLowerCase();
    const user = await User.findOne({ emailId: normalizedEmail });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await user.matchPassword(String(password));
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        _id: user._id,
        username: user.username,
        emailId: user.emailId,
      },
    });
  } catch (error) {
    console.log("loginUser error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const logoutUser = async (req,res) => {
  try {
    const { emailId } = req.body || {};

    const normalizedEmail = String(emailId).trim().toLowerCase();
    const user = await User.findOne({ emailId: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "user not found",
      });
    }

    // Implement logout logic here (e.g., invalidate token, clear session, etc.)
    
    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });


  } catch (error) {
    console.log("logoutUser error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export { createUser, loginUser, logoutUser };
