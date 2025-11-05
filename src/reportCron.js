const cron = require('node-cron');
const redis = require('./redisClient');
const users = require('./users');
const generateReport = require('./pdfReport');
const sendReportEmail = require('./emailer');
const logger = require('./logger');

// Schedule: every 5 minutes
cron.schedule('*/5 * * * *', async () => {
  logger.info('Report cron job started');
  for (const user of users) {
    const key = `bulk_status:${user.id}`;
    const statusStr = await redis.get(key);
    if (statusStr) {
      const status = JSON.parse(statusStr);
      try {
        const pdfBuffer = await generateReport({
          userId: status.userId,
          email: status.email,
          successCount: status.successCount,
          failCount: status.failCount,
          timestamp: status.timestamp,
          failedBooks: status.failedBooks
        });
        const emailSent = await sendReportEmail({
          to: status.email,
          pdfBuffer,
          userId: status.userId,
          timestamp: status.timestamp
        });
        if (emailSent) {
          await redis.del(key);
          logger.info(`Status record deleted from Redis for user ${user.id}`);
        }
      } catch (err) {
        logger.error(`Error generating/sending report for user ${user.id}: ${err.message}`);
      }
    }
  }
  logger.info('Report cron job finished');
});
