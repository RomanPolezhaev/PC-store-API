export function requireRole(role) {
  return function (req, res, next) {
    if (!req.user) {
      return res.status(401).json({
        error: "Authentication required",
      });
    }

    if (req.user.role !== role) {
      return res.status(403).json({
        error: "Access denied",
      });
    }

    next();
  };
}
