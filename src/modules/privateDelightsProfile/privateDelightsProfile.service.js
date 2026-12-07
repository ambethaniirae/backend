import PrivateDelightsProfile from './privateDelightsProfile.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class PrivateDelightsProfileService {
  async create(payload) {
    return PrivateDelightsProfile.create(payload);
  }

  async getAll(query = {}) {
    const filter = {};
    if (query.status && ['draft', 'published'].includes(query.status)) {
      filter.status = query.status;
    }
    return PrivateDelightsProfile.find(filter).sort({ updatedAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'private delights profile ID');
    const item = await PrivateDelightsProfile.findById(id);
    if (!item) {
      throw new AppError('Private delights profile entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'private delights profile ID');
    const item = await PrivateDelightsProfile.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('Private delights profile entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'private delights profile ID');
    const item = await PrivateDelightsProfile.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('Private delights profile entry not found', 404);
    }
    return item;
  }
}

export default new PrivateDelightsProfileService();
