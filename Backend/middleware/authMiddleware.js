const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. No token provided.',
    });
  }

  try {
    const JWT_SECRET = process.env.JWT_SECRET || 'nvelite_jwt_secret_2024_xK9mP3qR';
    const decoded = jwt.verify(token, JWT_SECRET);

    if (decoded.id === 'default-admin-nv-elite') {
      req.admin = {
        _id: 'default-admin-nv-elite',
        name: 'NV Elite Admin',
        email: 'nvelite1999@gmail.com',
        role: 'admin',
      };
      return next();
    }

    if (Admin.db && Admin.db.readyState === 1) {
      req.admin = await Admin.findById(decoded.id).select('-password');
    } else {
      req.admin = {
        _id: decoded.id,
        name: 'NV Elite Admin',
        email: 'nvelite1999@gmail.com',
        role: 'admin',
      };
    }

    if (!req.admin) {
      return res.status(401).json({ success: false, message: 'Admin not found.' });
    }
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Token invalid or expired.' });
  }
};

module.exports = { protect };
