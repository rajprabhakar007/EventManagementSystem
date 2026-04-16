import jwt from "jsonwebtoken";

// ✅ use env (same as controller)
const secretKey = process.env.JWT_SECRET;

const authenticateJWT = (req, res, next) => {
  const token = req.cookies.accessToken;

  // 🔍 debug (optional)
  console.log("TOKEN:", token);

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access token not found",
    });
  }

  try {
    const decoded = jwt.verify(token, secretKey);

    // ✅ attach user
    req.user = decoded;

    next();

  } catch (err) {
    console.log("JWT ERROR:", err.message);

    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Access token expired",
      });
    }

    return res.status(403).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export default authenticateJWT;