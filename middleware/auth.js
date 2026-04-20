import jwt from "jsonwebtoken";

const JWT_SECRET = "secret_key";

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(403).json({ ok: false, message: "forbidden" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(403).json({ ok: false, message: "forbidden" });
  }
};

export { JWT_SECRET };
export default authMiddleware;