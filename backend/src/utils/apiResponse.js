export class apiResponse {
  constructor(statuscode, message, data = null) {
    this.statuscode = statuscode;
    this.message = message;
    this.data = data;
    this.success = true;
  }
}
