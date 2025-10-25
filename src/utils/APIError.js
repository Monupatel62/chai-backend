class APIError extends Error {
    constructor (
        statusCode,
        massagr = "An error occurred",
        error = [],
        stack = ""
    ){
        supper (massage)
        this.statusCode = statusCode;
        this.data = null;
        this.massage = massage
        this.success = false;
        this.error = error;

        if(stack){
            this.stack = stack;
        }else{
            error.captureStackTrace(this, this.constructor);
        }
    }
}

export { APIError };