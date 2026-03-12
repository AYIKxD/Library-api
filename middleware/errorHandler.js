const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map((val) => val.message);
        return res.status(400).json({
            success: false,
            error: messages,
        });
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue);
        return res.status(400).json({
            success: false,
            error: `Duplicate value entered for ${field} field`,
        });
    }

    // Mongoose bad ObjectId (CastError)
    if (err.name === "CastError") {
        return res.status(404).json({
            success: false,
            error: "Resource not found",
        });
    }

    // Default server error
    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message || "Internal Server Error",
    });
};

module.exports = errorHandler;
