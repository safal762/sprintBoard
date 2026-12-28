export const asyncHandeler = (requesthandeler) => (req, res, next) => {
  try {
    return requesthandeler(req, res, next);
  } catch (error) {
    console.log("asyncHandeler::error::", error || error.message);
    next(error);
  }
};
