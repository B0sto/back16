function isAdmin(req, res, next) {
  const role = req.headers.role;
  if (role !== "admin") {
    return res.status(403).json({ error: "Access denied. Admins only." });
  }
  next();
}

function isEditor(req, res, next) {
  const role = req.headers.role;
  if (role === "admin" || role === "editor") {
    return next();
  }
  res.status(403).json({ error: "Access denied. Editors/Admins only." });
}

module.exports = { isAdmin, isEditor };
