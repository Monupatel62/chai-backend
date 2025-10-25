const asyncHandler = (requesrHandler) => {
    (req, res, next) => {
    Promise.resolve(requesrHandler(req, res, next)).catch((err) => next())
    }
};


export { asyncHandler };











/*const asyncHandler = (fn) => async (req, res, next) => {
    try {
        await fn(req, res, next);
    } catch (error) {
        res.status(error.code || 500).json({
            success: false, // should be false since it’s an error
            message: error.message,
        });
    }
};

export { asyncHandler };*/
