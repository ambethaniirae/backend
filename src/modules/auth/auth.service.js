import jwt from 'jsonwebtoken';
import User from '../user/user.model.js';
import AppError from '../../utils/AppError.js';

class AuthService {
  signToken(user) {
    return jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
  }

  async register({ name, email, password }) {
    const normalizedEmail = email.toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });

    if (existing) {
      throw new AppError('Email is already registered', 409);
    }

    const user = await User.create({
      name,
      email: normalizedEmail,
      password,
      role: 'user',
    });

    const token = this.signToken(user);

    return {
      token,
      user,
    };
  }

  async login({ email, password }) {
    const normalizedEmail = email.toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      throw new AppError('Invalid email or password', 401);
    }

    if (user.isBlock) {
      throw new AppError('Your account has been blocked. Please contact an administrator.', 403);
    }

    const token = this.signToken(user);

    return {
      token,
      user: user.toJSON(),
    };
  }

  async getProfile(userId) {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }
}

export default new AuthService();
