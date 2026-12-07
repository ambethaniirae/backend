import userService from './user.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class UserController {
  createUser = catchAsync(async (req, res) => {
    const user = await userService.createUser(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'User created successfully',
      data: user,
    });
  });

  getAllUsers = catchAsync(async (req, res) => {
    const { users, meta } = await userService.getAllUsers(req.query);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Users retrieved successfully',
      data: users,
      meta,
    });
  });

  getUserById = catchAsync(async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'User retrieved successfully',
      data: user,
    });
  });

  updateUser = catchAsync(async (req, res) => {
    const user = await userService.updateUser(req.params.id, req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'User updated successfully',
      data: user,
    });
  });

  blockUser = catchAsync(async (req, res) => {
    const user = await userService.setBlockStatus(req.params.id, true, req.user._id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'User blocked successfully',
      data: user,
    });
  });

  unblockUser = catchAsync(async (req, res) => {
    const user = await userService.setBlockStatus(req.params.id, false, req.user._id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'User unblocked successfully',
      data: user,
    });
  });

  deleteUser = catchAsync(async (req, res) => {
    await userService.deleteUser(req.params.id, req.user._id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'User deleted successfully',
      data: null,
    });
  });
}

export default new UserController();
