const cron = require('node-cron');
const redis = require('./redisClient');
const logger = require('./logger');
const users = require('./users');

// Simulated DB for books
const booksDB = [];

// Simulate bulk book insertion for each user
function simulateBulkInsert(userId, books) {
  const results = { success: [], failed: [] };
  books.forEach(book => {
    if (book.title && book.author) {
      booksDB.push({ ...book, userId });
      results.success.push(book);
    } else {
      results.failed.push({ ...book, reason: 'Missing title or author' });
    }
  });
  return results;
}

// Schedule: every minute for demo
cron.schedule('* * * * *', async () => {
  logger.info('Bulk insert cron job started');
  for (const user of users) {
    // Simulate books to insert (in real app, fetch from user queue)
    const books = [
      { title: 'Book A', author: 'Author X' },
      { title: '', author: 'Author Y' }, // fail
      { title: 'Book B', author: 'Author Z' }
    ];
    const { success, failed } = simulateBulkInsert(user.id, books);
    // Store status in Redis
    const status = {
      userId: user.id,
      email: user.email,
      successCount: success.length,
      failCount: failed.length,
      failedBooks: failed,
      timestamp: new Date().toISOString()
    };
    await redis.set(`bulk_status:${user.id}`, JSON.stringify(status));
    logger.info(`Bulk insert status updated in Redis for user ${user.id}`);
  }
  logger.info('Bulk insert cron job finished');
});

module.exports = booksDB;
