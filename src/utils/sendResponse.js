const sendResponse = (res, { statusCode = 200, message = 'Successfully completed', data = null, meta = null }) => {
  const payload = {
    success: true,
    message,
    data,
  };

  if (meta) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
};

export default sendResponse;
