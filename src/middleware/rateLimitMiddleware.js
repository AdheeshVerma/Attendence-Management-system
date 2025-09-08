const rateLimit = ({windowMs = 60000, max = 100, message = 'Too many requests, please try again later.', statusCode = 429} = {}) => {
  // In‑memory store: ip -> {count, startTime}
  const ipMap = new Map()

  // Periodic cleanup to prevent memory leak
  const cleanupInterval = setInterval(() => {
    const now = Date.now()
    for (const [ip, record] of ipMap.entries()) {
      if (now - record.startTime > windowMs) {
        ipMap.delete(ip)
      }
    }
  }, windowMs).unref()

  // Middleware function
  return (req, res, next) => {
    const now = Date.now()
    const ip = req.ip || req.headers['x-forwarded-for'] || req.connection?.remoteAddress || 'unknown'
    let record = ipMap.get(ip)

    if (!record) {
      // First request from this IP within the window
      ipMap.set(ip, {count: 1, startTime: now})
      return next()
    }

    // Reset the window if it has elapsed
    if (now - record.startTime > windowMs) {
      record.count = 1
      record.startTime = now
      return next()
    }

    // Enforce limit
    if (record.count >= max) {
      res.status(statusCode).send(message)
    } else {
      record.count++
      next()
    }
  }
}

module.exports = rateLimit