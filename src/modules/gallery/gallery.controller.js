import galleryService from './gallery.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class GalleryController {
  create = catchAsync(async (req, res) => {
    const item = await galleryService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Gallery entry created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await galleryService.getAll(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Gallery entries retrieved successfully',
      data: items,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await galleryService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Gallery entry retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await galleryService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Gallery entry updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await galleryService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Gallery entry deleted successfully',
      data: null,
    });
  });
}

export default new GalleryController();
