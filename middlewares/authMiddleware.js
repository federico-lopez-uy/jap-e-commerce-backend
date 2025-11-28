const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');

module.exports = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ error: "Token requerido" });
  }

  const parts = token.split(" ");
  
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(403).json({ error: "Formato de token inválido" });
  }

  const tokenValue = parts[1];

  jwt.verify(tokenValue, jwtConfig.secret, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: "Token inválido o vencido" });
    }

    req.user = decoded;
    next();
  });
};
