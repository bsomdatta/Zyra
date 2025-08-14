// Simple authentication middleware for development/testing

module.exports = (req, res, next) => {
    // Check for Authorization header (optional for dev)
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authorization token missing or malformed" });
    }
    // You can extract the token if needed:
    // const token = authHeader.split(" ")[1];

    // TODO: Implement real JWT verification for production
    next();
};