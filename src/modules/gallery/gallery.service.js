import Gallery from './gallery.model.js';
import uploadService from '../upload/upload.service.js';
import AppError from '../../utils/AppError.js';
import { validateObjectId } from '../../utils/validateObjectId.js';

class GalleryService {
  async create(payload) {
    return Gallery.create(payload);
  }

  async getAll(query = {}) {
    const filter = {};
    if (query.status && ['draft', 'published'].includes(query.status)) {
      filter.status = query.status;
    }
    if (query.album) {
      filter.album = query.album;
    }
    if (query.isFeatured === 'true') {
      filter.isFeatured = true;
    }
    return Gallery.find(filter).sort({ order: 1, createdAt: -1 });
  }

  async getById(id) {
    validateObjectId(id, 'gallery ID');
    const item = await Gallery.findById(id);
    if (!item) {
      throw new AppError('Gallery entry not found', 404);
    }
    return item;
  }

  async update(id, payload) {
    validateObjectId(id, 'gallery ID');
    const item = await Gallery.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      throw new AppError('Gallery entry not found', 404);
    }
    return item;
  }

  async delete(id) {
    validateObjectId(id, 'gallery ID');
    const item = await Gallery.findByIdAndDelete(id);
    if (!item) {
      throw new AppError('Gallery entry not found', 404);
    }
    if (item.filename) {
      await uploadService.deleteFile(item.filename).catch(() => {});
    }
    return item;
  }
}

export default new GalleryService();
