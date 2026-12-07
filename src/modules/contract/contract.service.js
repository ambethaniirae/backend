import Contract from './contract.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class ContractService {
  async create(payload) {
    return Contract.create(payload);
  }

  async getAll(query = {}) {
    const filter = {};
    if (query.status && ['draft', 'published'].includes(query.status)) {
      filter.status = query.status;
    }
    return Contract.find(filter).sort({ updatedAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'contract ID');
    const item = await Contract.findById(id);
    if (!item) {
      throw new AppError('Contract entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'contract ID');
    const item = await Contract.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('Contract entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'contract ID');
    const item = await Contract.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('Contract entry not found', 404);
    }
    return item;
  }
}

export default new ContractService();
