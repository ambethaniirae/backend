import authService from './auth.service.js';
import catchAsync from '../../utils/catchAsync.js';
import sendResponse from '../../utils/sendResponse.js';

class AuthController {
  register = catchAsync(async (req, res) => {
    const result = await authService.register(req.body);
    return sendResponse(res, {
      statusCode: 201,
      message: 'User registered successfully',
      data: result,
    });
  });

  login = catchAsync(async (req, res) => {
    const result = await authService.login(req.body);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Login successful',
      data: result,
    });
  });

  getMe = catchAsync(async (req, res) => {
    const user = await authService.getProfile(req.user._id);
    return sendResponse(res, {
      statusCode: 200,
      message: 'Authenticated user retrieved successfully',
      data: user,
    });
  });
}

export default new AuthController();
