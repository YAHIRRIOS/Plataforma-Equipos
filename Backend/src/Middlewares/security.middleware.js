// Cabeceras básicas de seguridad HTTP
export const securityHeaders = (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-DNS-Prefetch-Control', 'off');
  next();
};

// Detecta operadores NoSQL ($...) o rutas con punto (.) en objetos de entrada
function hasDangerousKey(value) {
  if (!value || typeof value !== 'object') return false;
  if (Array.isArray(value)) return value.some(hasDangerousKey);

  for (const key of Object.keys(value)) {
    if (key.startsWith('$') || key.includes('.')) {
      return true;
    }
    if (hasDangerousKey(value[key])) {
      return true;
    }
  }
  return false;
}

export const rejectNoSqlOperators = (req, res, next) => {
  if (
    hasDangerousKey(req.body) ||
    hasDangerousKey(req.query) ||
    hasDangerousKey(req.params)
  ) {
    return res.status(400).json({ error: 'Entrada inválida detectada' });
  }
  next();
};

// Rate limiter en memoria por IP para endpoints sensibles
export const createRateLimiter = ({ windowMs, max = 5, message }) => {
  const hits = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip || 'unknown';
    const record = hits.get(key);

    if (!record || now - record.startTime >= windowMs) {
      hits.set(key, { count: 1, startTime: now });
      return next();
    }

    if (record.count >= max) {
      return res.status(429).json({
        error: message || 'Demasiadas solicitudes. Inténtalo más tarde.'
      });
    }

    record.count += 1;
    next();
  };
};
