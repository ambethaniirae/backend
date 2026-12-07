import Rates from './rates.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class RatesService {
  async create(payload) {
    return Rates.create(payload);
  }

  async getAll(query = {}) {
    const filter = {};
    if (query.status && ['draft', 'published'].includes(query.status)) {
      filter.status = query.status;
    }
    if (query.isVisible === 'true') {
      filter.isVisible = true;
    }
    return Rates.find(filter).sort({ order: 1, createdAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'rates ID');
    const item = await Rates.findById(id);
    if (!item) {
      throw new AppError('Rates entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'rates ID');
    const item = await Rates.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('Rates entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'rates ID');
    const item = await Rates.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('Rates entry not found', 404);
    }
    return item;
  }
}

export default new RatesService();
