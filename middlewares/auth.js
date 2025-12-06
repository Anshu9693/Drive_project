const jwt = require("jsonwebtoken");

function auth(req, res, next) {
  const token = req.cookies.token;
 if (!token) {
  return res.status(401).json({ message: "Unauthorized" });
}


  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    console.log(decoded);
    return next();
  } catch (error) {
    return res.status(401).json({
      messaage: "unauthorized",
    });
  }
}

module.exports = auth;
