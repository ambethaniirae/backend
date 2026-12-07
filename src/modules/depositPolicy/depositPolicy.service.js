import DepositPolicy from './depositPolicy.model.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class DepositPolicyService {
  async create(payload) {
    return DepositPolicy.create(payload);
  }

  async getAll(query = {}) {
    const filter = {};
    if (query.status && ['draft', 'published'].includes(query.status)) {
      filter.status = query.status;
    }
    return DepositPolicy.find(filter).sort({ updatedAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'deposit policy ID');
    const item = await DepositPolicy.findById(id);
    if (!item) {
      throw new AppError('Deposit policy entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'deposit policy ID');
    const item = await DepositPolicy.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('Deposit policy entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'deposit policy ID');
    const item = await DepositPolicy.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('Deposit policy entry not found', 404);
    }
    return item;
  }
}

export default new DepositPolicyService();
