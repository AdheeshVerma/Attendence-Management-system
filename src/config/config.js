require('dotenv').config();

const env = process.env;

const getEnv = (key, fallback) => {
  if (env[key] !== undefined && env[key] !== null && env[key] !== '') {
    return env[key];
  }
  if (fallback !== undefined) {
    return fallback;
  }
  throw new Error(`Missing required environment variable: ${key}`);
};

const config = {
  // Application
  app: {
    env: getEnv('NODE_ENV', 'development'),
    port: parseInt(getEnv('PORT', '3000'), 10),
    name: getEnv('APP_NAME', 'Octodock'),
  },

  // Database
  db: {
    url: getEnv('DATABASE_URL'),
    poolSize: parseInt(getEnv('DB_POOL_SIZE', '10'), 10),
  },

  // Security
  security: {
    jwtSecret: getEnv('JWT_SECRET'),
    jwtExpiresIn: getEnv('JWT_EXPIRES_IN', '1h'),
    bcryptSaltRounds: parseInt(getEnv('BCRYPT_SALT_ROUNDS', '12'), 10),
  },

  // Logging
  logger: {
    level: getEnv('LOG_LEVEL', 'info'),
    format: getEnv('LOG_FORMAT', 'combined'),
  },

  // External Services
  services: {
    redis: {
      host: getEnv('REDIS_HOST', '127.0.0.1'),
      port: parseInt(getEnv('REDIS_PORT', '6379'), 10),
      password: env['REDIS_PASSWORD'] || undefined,
    },
    smtp: {
      host: getEnv('SMTP_HOST'),
      port: parseInt(getEnv('SMTP_PORT'), 10),
      user: getEnv('SMTP_USER'),
      pass: getEnv('SMTP_PASS'),
      secure: env['SMTP_SECURE'] === 'true',
    },
  },
};

module.exports = config;
