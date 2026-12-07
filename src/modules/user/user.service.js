import User from './user.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class UserService {
  async createUser(payload) {
    const existing = await User.findOne({ email: payload.email.toLowerCase() });
    if (existing) {
      throw new AppError('A user with this email already exists', 409);
    }

    const user = await User.create({
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: payload.role || 'user',
      isBlock: Boolean(payload.isBlock),
      isSuperAdmin: false,
    });
    return user;
  }

  async getAllUsers(query = {}) {
    const page = Math.max(parseInt(query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(query.limit, 10) || 20, 1), 100);
    const skip = (page - 1) * limit;

    const filter = {};
    if (query.role && ['admin', 'user'].includes(query.role)) {
      filter.role = query.role;
    }
    if (query.isBlock !== undefined && query.isBlock !== '') {
      filter.isBlock = query.isBlock === 'true' || query.isBlock === true;
    }
    if (query.search) {
      const regex = new RegExp(query.search.trim(), 'i');
      filter.$or = [{ name: regex }, { email: regex }];
    }

    const sortBy = query.sortBy || 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

    const [users, total] = await Promise.all([
      User.find(filter)
        .sort({ [sortBy]: sortOrder })
        .skip(skip)
        .limit(limit),
      User.countDocuments(filter),
    ]);

    return {
      users,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getUserById(userId) {
    validateObjectId(userId, 'user ID');
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }

  async updateUser(userId, payload) {
    validateObjectId(userId, 'user ID');
    const user = await User.findById(userId).select('+password');
    if (!user) {
      throw new AppError('User not found', 404);
    }

    if (payload.email && payload.email.toLowerCase() !== user.email) {
      const existing = await User.findOne({ email: payload.email.toLowerCase() });
      if (existing) {
        throw new AppError('A user with this email already exists', 409);
      }
    }

    if (user.isSuperAdmin && (payload.role === 'user' || payload.isBlock === true)) {
      throw new AppError('Super admin role or active status cannot be revoked', 403);
    }

    const allowedFields = ['name', 'email', 'password', 'role', 'isBlock'];
    for (const field of allowedFields) {
      if (payload[field] !== undefined) {
        user[field] = payload[field];
      }
    }

    await user.save();
    return User.findById(user._id);
  }

  async setBlockStatus(userId, isBlock, actorId) {
    validateObjectId(userId, 'user ID');

    if (actorId && actorId.toString() === userId.toString() && isBlock) {
      throw new AppError('You cannot block your own account', 400);
    }

    const existingUser = await User.findById(userId);
    if (!existingUser) {
      throw new AppError('User not found', 404);
    }
    if (existingUser.isSuperAdmin && isBlock) {
      throw new AppError('Super admin account cannot be blocked', 403);
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { isBlock },
      { new: true, runValidators: true }
    );

    return user;
  }

  async deleteUser(userId, actorId) {
    validateObjectId(userId, 'user ID');

    if (actorId && actorId.toString() === userId.toString()) {
      throw new AppError('You cannot delete your own account', 400);
    }

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      throw new AppError('User not found', 404);
    }
    if (targetUser.isSuperAdmin) {
      throw new AppError('Super admin account cannot be deleted', 403);
    }

    const user = await User.findByIdAndDelete(userId);
    return user;
  }
}

export default new UserService();
