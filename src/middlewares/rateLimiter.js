const ipObj = {};
const createRateLimiter = ({ windowMs, maxRequests, message }) => {
    return (req, res, next) => {
        const ip = req.ip;
        const now = Date.now();
        if (!ipObj[ip] || now - ipObj[ip].startTime > windowMs) {
            ipObj[ip] = { count: 1, startTime: now };
            return next();
        }
        ipObj[ip].count += 1;
        if (ipObj[ip].count > maxRequests) {
            return res.error(429, {
                message,
            });
        }
        next();
    };
};

export const apiRateLimiter = createRateLimiter({
    windowMs: 60000,
    maxRequests: 100,
    message: "Too many requests",
});
