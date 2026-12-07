import privateDelightsProfileService from './privateDelightsProfile.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class PrivateDelightsProfileController {
  create = catchAsync(async (req, res) => {
    const item = await privateDelightsProfileService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Private delights profile entry created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await privateDelightsProfileService.getAll(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Private delights profile entries retrieved successfully',
      data: items,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await privateDelightsProfileService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Private delights profile entry retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await privateDelightsProfileService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Private delights profile entry updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await privateDelightsProfileService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Private delights profile entry deleted successfully',
      data: null,
    });
  });
}

export default new PrivateDelightsProfileController();
