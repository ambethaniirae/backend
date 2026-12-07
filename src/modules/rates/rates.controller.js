import ratesService from './rates.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class RatesController {
  create = catchAsync(async (req, res) => {
    const item = await ratesService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Rates entry created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await ratesService.getAll(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Rates entries retrieved successfully',
      data: items,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await ratesService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Rates entry retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await ratesService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Rates entry updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await ratesService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Rates entry deleted successfully',
      data: null,
    });
  });
}

export default new RatesController();
