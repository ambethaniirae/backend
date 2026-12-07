import homepageService from './homepage.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class HomepageController {
  create = catchAsync(async (req, res) => {
    const item = await homepageService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Homepage configuration created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await homepageService.getAll();
    return sendResponse(res, {
      statusCode: 200,
      message: 'Homepage configurations retrieved successfully',
      data: items,
    });
  });

  getPublished = catchAsync(async (req, res) => {
    const item = await homepageService.getPublished();
    return sendResponse(res, {
      statusCode: 200,
      message: 'Published homepage retrieved successfully',
      data: item,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await homepageService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Homepage configuration retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await homepageService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Homepage configuration updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await homepageService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Homepage configuration deleted successfully',
      data: null,
    });
  });
}

export default new HomepageController();
