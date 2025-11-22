export const handleError = (statusCode, message) => {
  const error = new Error();
  error.statusCode = statusCode.startWith("4") ? statusCode : 500;
  error.message = message;
  return error;
};
