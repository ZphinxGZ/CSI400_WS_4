const jwt = require("jsonwebtoken");
const SECRET_KEY = "secretKey"; // ควรเก็บไว้ใน .env
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  // const authUser = req.body;
  // if(authUser.username == )

  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>
  if (!token) return res.status(401).json({ message: "No token provided" });
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user; // เก็บข้อมูล user ลง req
    next();
  });
}
module.exports = authenticateToken;
