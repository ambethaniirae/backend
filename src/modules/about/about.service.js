import About from './about.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class AboutService {
  async create(payload) {
    return About.create(payload);
  }

  async getAll(query = {}) {
    const filter = {};
    if (query.status && ['draft', 'published'].includes(query.status)) {
      filter.status = query.status;
    }
    return About.find(filter).sort({ order: 1, updatedAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'about ID');
    const item = await About.findById(id);
    if (!item) {
      throw new AppError('About entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'about ID');
    const item = await About.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('About entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'about ID');
    const item = await About.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('About entry not found', 404);
    }
    return item;
  }
}

export default new AboutService();
