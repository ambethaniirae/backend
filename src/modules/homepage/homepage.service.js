import Homepage from './homepage.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class HomepageService {
  async create(payload) {
    return Homepage.create(payload);
  }

  async getAll() {
    return Homepage.find().sort({ updatedAt: -1 });
  }

  async getPublished() {
    return Homepage.findOne({ status: 'published' }).sort({ updatedAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'homepage ID');
    const item = await Homepage.findById(id);
    if (!item) {
      throw new AppError('Homepage entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'homepage ID');
    const item = await Homepage.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('Homepage entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'homepage ID');
    const item = await Homepage.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('Homepage entry not found', 404);
    }
    return item;
  }
}

export default new HomepageService();
