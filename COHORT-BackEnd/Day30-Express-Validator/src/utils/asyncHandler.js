const asyncHandler = (functionHandler) => {
  return (req, res, next) => {
    Promise.resolve(functionHandler(req, res, next)).catch(next);
  };
};

export default asyncHandler;
