import jwt from 'jsonwebtoken';
import User from '../modules/user/user.model.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';

const extractToken = (req) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }
  return null;
};

export const protect = catchAsync(async (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    return next(new AppError('Authentication required. Please provide a valid token.', 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id);

  if (!user) {
    return next(new AppError('The user belonging to this token no longer exists.', 401));
  }

  if (user.isBlock) {
    return next(new AppError('Your account has been blocked. Access denied.', 403));
  }

  req.user = user;
  next();
});

export const optionalAuth = catchAsync(async (req, res, next) => {
  const token = extractToken(req);

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (user && !user.isBlock) {
      req.user = user;
    }
  } catch {
    // Ignore invalid/expired token on optional auth routes
  }

  next();
});
