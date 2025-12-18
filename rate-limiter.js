  const rateMapper = new Map();

  export function rateLimiter(options) {
    const { windowMs = 1000 * 60 * 15, limit = 100 } = options;

    return function (req, res, next) {
      const key = req.ip;
      const currTime = new Date();

      if (!rateMapper.has(key)) {
        rateMapper.set(key, { count: 1, startTime: currTime });
        return next();
      }

      const userData = rateMapper.get(key);

      if (currTime - userData.startTime > windowMs) {
        rateMapper.set(key, { count: 1, startTime: currTime });
        return next();
      }

      userData.count++;

      if (userData.count > limit) {
        return res
          .status(429)
          .json({ message: "Too many request!! try after some time" });
      }
      next();
    };
  }