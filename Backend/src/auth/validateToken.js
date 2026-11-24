import jwt from 'jsonwebtoken';
import config from '../config.js';

export const verifyToken = (req, res, next) => {
  const token = req.cookies?.token; 

  if (!token) {
    return res.status(401).json({ error: 'Token no enviado' });
  }

  try {
    const decoded = jwt.verify(token, config.jwt_secret.jwt);
    req.user = decoded;

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(403).json({ error: 'Token expirado' });
    } else if (err.name === 'JsonWebTokenError') {
      return res.status(403).json({ error: 'Token inválido' });
    } else {
      return res.status(500).json({ error: 'Error al verificar el token' });
    }
  }
};
