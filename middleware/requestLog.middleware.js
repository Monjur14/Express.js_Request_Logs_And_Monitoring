const {addRequestLog} = require('../InMemoryDB/requestlogs');

function requestLogMiddleware(req, res, next) {
  const ip = (req.headers["x-forwarded-for"] || req.ip).split(",")[0].trim();
  const startTime = Date.now();

  res.on("finish", () => {
    const log = {
      method: req.method,
      url: req.originalUrl,
      ip: ip,
      userAgent: req.get("User-Agent"),
      timestamp: new Date().toISOString(),
      responseTime: Date.now() - startTime,
    };

    addRequestLog(log);
  });

  next();
}

module.exports = requestLogMiddleware;
