import depositPolicyService from './depositPolicy.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class DepositPolicyController {
  create = catchAsync(async (req, res) => {
    const item = await depositPolicyService.create(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'Deposit policy entry created successfully',
      data: item,
    });
  });

  getAll = catchAsync(async (req, res) => {
    const items = await depositPolicyService.getAll(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Deposit policy entries retrieved successfully',
      data: items,
    });
  });

  getById = catchAsync(async (req, res) => {
    const item = await depositPolicyService.getById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Deposit policy entry retrieved successfully',
      data: item,
    });
  });

  update = catchAsync(async (req, res) => {
    const item = await depositPolicyService.update(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Deposit policy entry updated successfully',
      data: item,
    });
  });

  delete = catchAsync(async (req, res) => {
    await depositPolicyService.delete(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Deposit policy entry deleted successfully',
      data: null,
    });
  });
}

export default new DepositPolicyController();
