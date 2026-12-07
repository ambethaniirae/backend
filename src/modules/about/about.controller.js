import aboutService from './about.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class AboutController {
  create = catchAsync(async (req, res) => {
    const item = await aboutService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'About entry created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await aboutService.getAll(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'About entries retrieved successfully',
      data: items,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await aboutService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'About entry retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await aboutService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'About entry updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await aboutService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'About entry deleted successfully',
      data: null,
    });
  });
}

export default new AboutController();
