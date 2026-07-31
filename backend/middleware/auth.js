import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "random#secret";

const authMiddleware = (req, res, next) => {
    const tokenFromHeader = req.headers.token || req.headers.authorization;
    const token = typeof tokenFromHeader === "string"
        ? tokenFromHeader.replace(/^Bearer\s+/i, "").trim()
        : "";

    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized login again" });
    }

    try {
        console.log("auth token received:", token);
        console.log("auth secret used:", JWT_SECRET);
        const tokenDecode = jwt.verify(token, JWT_SECRET);
        req.body = req.body || {};
        req.body.userId = tokenDecode.id || tokenDecode._id || tokenDecode.userId;
        req.user = tokenDecode;
        next();
    } catch (error) {
        console.log("auth verify error:", error.message);
        return res.status(401).json({ success: false, message: "Invalid token" });
    }
};

export default authMiddleware;