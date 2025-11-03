export class NetworkError extends Error {
  constructor(message = "Network Error") {
    super(message);
    this.name = "NetworkError";
  }
}

export class DataError extends Error {
  constructor(message = "Data Error") {
    super(message);
    this.name = "DataError";
  }
}

export class APIError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
    }

}