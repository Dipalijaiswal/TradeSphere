
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

// Import Models
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");

// Configuration
const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || JWT_SECRET;

const app = express();

// Middleware
app.set("trust proxy", 1);
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);

      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origin is not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "10kb" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again later." },
});

const sha256 = (value) =>
  crypto.createHash("sha256").update(value).digest("hex");

const getCookie = (req, name) => {
  const cookie = (req.headers.cookie || "")
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${name}=`));

  return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : null;
};

const setRefreshCookie = (res, refreshToken) => {
  const isProduction = process.env.NODE_ENV === "production";
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/",
  });
};

const clearRefreshCookie = (res) => {
  const isProduction = process.env.NODE_ENV === "production";
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  });
};

const createAccessToken = (user) =>
  jwt.sign(
    { userId: user._id, email: user.email },
    JWT_SECRET,
    { expiresIn: "15m" }
  );

const createRefreshToken = (user) =>
  jwt.sign(
    { userId: user._id, tokenVersion: crypto.randomUUID() },
    JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

const requireAuth = (req, res, next) => {
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Session expired. Please log in again." });
  }
};

// ================= HOME ROUTE =================

app.get("/", (req, res) => {
  res.send("Zerodha Backend is running!");
});

// ================= USER SIGNUP =================

app.post("/signup", authLimiter, async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return res.status(400).json({
        message: "Please enter a valid email address",
      });
    }

    if (!/^[0-9]{10}$/.test(String(phone).trim())) {
      return res.status(400).json({
        message: "Please enter a valid 10-digit phone number",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters",
      });
    }

    const existingUser = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new UserModel({
      name: name.trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Account created successfully!",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
      },
    });
  } catch (err) {
    console.error("Signup Error:", err);

    if (err.code === 11000) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    return res.status(500).json({
      message: "Error creating account",
    });
  }
});

// ================= USER LOGIN =================

app.post("/login", authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    if (!JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET is not configured",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find user by email
    const user = await UserModel.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare entered password with hashed password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = createAccessToken(user);
    const refreshToken = createRefreshToken(user);
    const refreshTokenHash = sha256(refreshToken);

    user.refreshTokens = (user.refreshTokens || [])
      .filter((entry) => entry.expiresAt > new Date())
      .concat({
        tokenHash: refreshTokenHash,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
    await user.save();
    setRefreshCookie(res, refreshToken);

    return res.status(200).json({
      message: "Login successful!",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (err) {
    console.error("Login Error:", err);

    return res.status(500).json({
      message: "Error during login",
    });
  }
});

app.post("/auth/refresh", authLimiter, async (req, res) => {
  try {
    const refreshToken = getCookie(req, "refreshToken");
    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh session not found" });
    }

    const payload = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
    const user = await UserModel.findById(payload.userId);
    if (!user) {
      clearRefreshCookie(res);
      return res.status(401).json({ message: "Refresh session is invalid" });
    }

    const oldHash = sha256(refreshToken);
    const savedToken = (user.refreshTokens || []).find(
      (entry) => entry.tokenHash === oldHash && entry.expiresAt > new Date()
    );
    if (!savedToken) {
      clearRefreshCookie(res);
      return res.status(401).json({ message: "Refresh session is invalid" });
    }

    const newRefreshToken = createRefreshToken(user);
    user.refreshTokens = (user.refreshTokens || [])
      .filter(
        (entry) =>
          entry.tokenHash !== oldHash && entry.expiresAt > new Date()
      )
      .concat({
        tokenHash: sha256(newRefreshToken),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      });
    await user.save();

    setRefreshCookie(res, newRefreshToken);
    return res.json({
      token: createAccessToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    clearRefreshCookie(res);
    return res.status(401).json({ message: "Refresh session expired" });
  }
});

app.get("/auth/me", requireAuth, async (req, res) => {
  try {
    const user = await UserModel.findById(req.auth.userId).select(
      "_id name email phone"
    );
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Unable to validate session" });
  }
});

app.post("/auth/logout", async (req, res) => {
  try {
    const refreshToken = getCookie(req, "refreshToken");
    if (refreshToken) {
      const payload = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
      const user = await UserModel.findById(payload.userId);
      if (user) {
        const tokenHash = sha256(refreshToken);
        user.refreshTokens = (user.refreshTokens || []).filter(
          (entry) => entry.tokenHash !== tokenHash
        );
        await user.save();
      }
    }
  } catch (error) {
    // Invalid or expired refresh tokens are cleared locally below.
  }

  clearRefreshCookie(res);
  return res.json({ message: "Logged out successfully" });
});

app.post("/auth/forgot-password", authLimiter, async (req, res) => {
  const normalizedEmail = String(req.body.email || "").trim().toLowerCase();

  if (!normalizedEmail) {
    return res.status(400).json({ message: "Email is required" });
  }

  const user = await UserModel.findOne({ email: normalizedEmail });
  if (user) {
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.passwordResetTokenHash = sha256(resetToken);
    user.passwordResetExpiresAt = new Date(Date.now() + 30 * 60 * 1000);
    await user.save();

    if (process.env.NODE_ENV !== "production") {
      return res.json({
        message: "If the email exists, password reset instructions are available.",
        resetToken,
      });
    }
  }

  return res.json({
    message: "If the email exists, password reset instructions are available.",
  });
});

app.post("/auth/reset-password", authLimiter, async (req, res) => {
  const { token, password } = req.body;
  if (!token || !password) {
    return res.status(400).json({ message: "Reset token and new password are required" });
  }
  if (password.length < 8) {
    return res.status(400).json({ message: "Password must contain at least 8 characters" });
  }

  const tokenHash = sha256(token);
  const user = await UserModel.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpiresAt: { $gt: new Date() },
  });
  if (!user) {
    return res.status(400).json({ message: "Reset link is invalid or has expired" });
  }

  user.password = await bcrypt.hash(password, 12);
  user.passwordResetTokenHash = null;
  user.passwordResetExpiresAt = null;
  user.refreshTokens = [];
  await user.save();

  clearRefreshCookie(res);
  return res.json({ message: "Password updated successfully. Please log in again." });
});

// ================= ALL HOLDINGS =================

app.get("/allHoldings", requireAuth, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (err) {
    console.error("Holdings Error:", err);

    res.status(500).json({
      message: "Error fetching holdings",
    });
  }
});

// ================= ALL POSITIONS =================

app.get("/allPositions", requireAuth, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (err) {
    console.error("Positions Error:", err);

    res.status(500).json({
      message: "Error fetching positions",
    });
  }
});

// ================= NEW ORDER =================

app.post("/newOrder", requireAuth, async (req, res) => {
  try {
    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order saved successfully!",
    });
  } catch (err) {
    console.error("Order Error:", err);

    res.status(500).json({
      message: "Error saving order",
    });
  }
});

// ================= DATABASE CONNECTION =================

async function connectDB() {
  if (!MONGO_URL) {
    throw new Error("MONGO_URL is missing in your .env file");
  }

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in your .env file");
  }

  await mongoose.connect(MONGO_URL);

  console.log("MongoDB connected successfully!");

  const indexes = await UserModel.collection.indexes();

  console.log("User collection indexes:");
  console.log(indexes);
}

// ================= START SERVER =================

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`App started on port ${PORT}`);
    });
  } catch (err) {
    console.error("Unable to start backend:", err.message);
    process.exit(1);
  }
}

startServer();
