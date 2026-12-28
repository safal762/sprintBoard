export class apiError extends Error {
  constructor(statuscode, message, data = null, errors = [], stack = "") {
    super(message);
    this.statuscode = statuscode;
    this.message = message;
    this.data = data;
    this.errors = errors;
    this.success = false;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
