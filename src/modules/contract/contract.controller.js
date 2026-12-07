import contractService from './contract.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class ContractController {
  create = catchAsync(async (req, res) => {
    const item = await contractService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Contract entry created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await contractService.getAll(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Contract entries retrieved successfully',
      data: items,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await contractService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Contract entry retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await contractService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Contract entry updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await contractService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Contract entry deleted successfully',
      data: null,
    });
  });
}

export default new ContractController();
