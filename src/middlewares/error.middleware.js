const handleCastError = (err) => ({
  statusCode: 400,
  message: `Invalid ${err.path}: ${err.value}`,
  error: { path: err.path, value: err.value },
});

const handleDuplicateFieldsError = (err) => {
  const fields = Object.keys(err.keyValue || {});
  const field = fields[0] || 'field';
  return {
    statusCode: 409,
    message: `Duplicate value for ${field}. Please use another value.`,
    error: err.keyValue || {},
  };
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors || {}).map((item) => ({
    path: item.path,
    message: item.message,
  }));
  return {
    statusCode: 400,
    message: 'Database validation failed',
    error: errors,
  };
};

const handleJwtError = () => ({
  statusCode: 401,
  message: 'Invalid authentication token. Please log in again.',
  error: {},
});

const handleJwtExpiredError = () => ({
  statusCode: 401,
  message: 'Authentication token has expired. Please log in again.',
  error: {},
});

// eslint-disable-next-line no-unused-vars
const globalErrorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong';
  let error = err.errorDetails || {};

  if (err.name === 'CastError') {
    ({ statusCode, message, error } = handleCastError(err));
  } else if (err.code === 11000) {
    ({ statusCode, message, error } = handleDuplicateFieldsError(err));
  } else if (err.name === 'ValidationError') {
    ({ statusCode, message, error } = handleValidationError(err));
  } else if (err.name === 'JsonWebTokenError') {
    ({ statusCode, message, error } = handleJwtError());
  } else if (err.name === 'TokenExpiredError') {
    ({ statusCode, message, error } = handleJwtExpiredError());
  }

  const responsePayload = {
    success: false,
    message,
    error,
  };

  if (process.env.NODE_ENV === 'development' && statusCode === 500) {
    responsePayload.error = {
      ...((typeof error === 'object' && error !== null) ? error : {}),
      stack: err.stack,
    };
  }

  return res.status(statusCode).json(responsePayload);
};

export default globalErrorHandler;
