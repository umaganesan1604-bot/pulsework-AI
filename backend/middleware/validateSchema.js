
function validateSchema(req, res, next) {

    const {
        potholeId,
        location,
        severity,
        status,
        description
    } = req.body;

    if (
        typeof potholeId !== "string" ||
        typeof location !== "string" ||
        typeof severity !== "string" ||
        typeof status !== "string" ||
        typeof description !== "string"
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    if (
        potholeId.trim() === "" ||
        location.trim() === "" ||
        description.trim() === "" ||
        !["Low", "Medium", "High"].includes(severity) ||
        !["Pending", "In Progress", "Resolved"].includes(status)
    ) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    next();
}

export default validateSchema;
